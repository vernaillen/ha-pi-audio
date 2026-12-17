"""The Pi Audio integration."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN
from .coordinator import PiAudioConfigEntry, PiAudioCoordinator

PLATFORMS = [Platform.MEDIA_PLAYER, Platform.SELECT]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

FRONTEND_URL = f"/{DOMAIN}"
FRONTEND_PATH = Path(__file__).parent / "frontend"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Serve the FFT visualizer card and load it in the frontend."""
    # No cache headers: the card keeps its file name across versions
    await hass.http.async_register_static_paths(
        [StaticPathConfig(FRONTEND_URL, str(FRONTEND_PATH), cache_headers=False)]
    )
    add_extra_js_url(hass, f"{FRONTEND_URL}/pi-audio-fft-card.js")
    return True


async def async_setup_entry(hass: HomeAssistant, entry: PiAudioConfigEntry) -> bool:
    """Set up Pi Audio from a config entry."""
    coordinator = PiAudioCoordinator(hass, entry)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_create_background_task(
        hass, coordinator.async_listen(), name="pi_audio_hub_websocket"
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: PiAudioConfigEntry) -> bool:
    """Unload a config entry."""
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
