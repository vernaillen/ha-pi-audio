"""Coordinator for Pi Audio: REST for commands, the hub WebSocket for state."""

from __future__ import annotations

import asyncio
import json
import logging
from typing import Any

import aiohttp

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST, CONF_PORT
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import DOMAIN, PING_INTERVAL, RECONNECT_DELAY, REQUEST_TIMEOUT

_LOGGER = logging.getLogger(__name__)

type PiAudioConfigEntry = ConfigEntry[PiAudioCoordinator]


class PiAudioCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Holds the pi-audio hub state, pushed over the hub WebSocket."""

    config_entry: PiAudioConfigEntry

    def __init__(self, hass: HomeAssistant, entry: PiAudioConfigEntry) -> None:
        super().__init__(hass, _LOGGER, config_entry=entry, name=DOMAIN)
        self.base_url = f"http://{entry.data[CONF_HOST]}:{entry.data[CONF_PORT]}"
        self.connected = False
        self.config: dict[str, Any] = {}
        self._session = async_get_clientsession(hass)

    async def _request(self, method: str, path: str, payload: dict | None = None) -> Any:
        async with self._session.request(
            method,
            f"{self.base_url}{path}",
            json=payload,
            timeout=aiohttp.ClientTimeout(total=REQUEST_TIMEOUT),
        ) as response:
            response.raise_for_status()
            return await response.json()

    async def _async_update_data(self) -> dict[str, Any]:
        try:
            self.config = await self._request("GET", "/api/config")
            state = await self._request("GET", "/api/hub/state")
        except (aiohttp.ClientError, TimeoutError) as err:
            raise UpdateFailed(f"Cannot reach pi-audio at {self.base_url}: {err}") from err
        self.connected = True
        return state

    async def async_post(self, path: str, payload: dict[str, Any]) -> None:
        """Send a command to pi-audio."""
        try:
            await self._request("POST", path, payload)
        except aiohttp.ClientResponseError as err:
            raise HomeAssistantError(
                f"pi-audio refused {path}: {err.status} {err.message}"
            ) from err
        except (aiohttp.ClientError, TimeoutError) as err:
            raise HomeAssistantError(f"Cannot reach pi-audio: {err}") from err

    async def async_listen(self) -> None:
        """Keep the hub WebSocket open; runs until the config entry unloads."""
        url = f"{self.base_url}/api/hub/ws"
        while True:
            try:
                async with self._session.ws_connect(url, heartbeat=30) as ws:
                    await ws.send_json(
                        {"type": "hello", "role": "web", "foreground": False}
                    )
                    self.config = await self._request("GET", "/api/config")
                    self.connected = True
                    ping = asyncio.create_task(self._async_ping(ws))
                    try:
                        async for message in ws:
                            if message.type is aiohttp.WSMsgType.TEXT:
                                self._handle_message(message.data)
                    finally:
                        ping.cancel()
            except (aiohttp.ClientError, TimeoutError) as err:
                _LOGGER.debug("Hub WebSocket to %s failed: %s", url, err)
            if self.connected:
                _LOGGER.info("Lost connection to pi-audio at %s", self.base_url)
                self.connected = False
                self.async_update_listeners()
            await asyncio.sleep(RECONNECT_DELAY)

    async def _async_ping(self, ws: aiohttp.ClientWebSocketResponse) -> None:
        try:
            while True:
                await asyncio.sleep(PING_INTERVAL)
                await ws.send_json({"type": "ping"})
        except (aiohttp.ClientError, ConnectionError):
            return

    def _handle_message(self, text: str) -> None:
        try:
            message = json.loads(text)
        except ValueError:
            return
        if not isinstance(message, dict):
            return
        kind = message.pop("type", None)
        if kind == "snapshot":
            self.async_set_updated_data(message)
        elif kind == "state":
            self.async_set_updated_data({**self.data, **message})

    @property
    def active_chain(self) -> dict[str, Any] | None:
        """The state of the chain pi-audio currently treats as active."""
        chain_id = self.data.get("activeChain", {}).get("chainId")
        return next(
            (chain for chain in self.data.get("chains", []) if chain["id"] == chain_id),
            None,
        )
