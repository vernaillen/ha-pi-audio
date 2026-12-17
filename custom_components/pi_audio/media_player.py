"""Media player for Pi Audio: the active chain, its source and volume."""

from __future__ import annotations

from datetime import UTC, datetime
from typing import Any

from homeassistant.components.media_player import (
    MediaPlayerDeviceClass,
    MediaPlayerEntity,
    MediaPlayerEntityFeature,
    MediaPlayerState,
    MediaType,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import CHAIN_VISUALIZER_DEVICES, MIN_VOLUME_DB, SOURCE_SERVICES, TRANSPORT_SERVICES
from .coordinator import PiAudioConfigEntry, PiAudioCoordinator
from .entity import PiAudioEntity

BASE_FEATURES = (
    MediaPlayerEntityFeature.SELECT_SOURCE
    | MediaPlayerEntityFeature.VOLUME_SET
    | MediaPlayerEntityFeature.VOLUME_STEP
)
TRANSPORT_FEATURES = (
    MediaPlayerEntityFeature.PLAY
    | MediaPlayerEntityFeature.PAUSE
    | MediaPlayerEntityFeature.STOP
    | MediaPlayerEntityFeature.NEXT_TRACK
    | MediaPlayerEntityFeature.PREVIOUS_TRACK
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PiAudioConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the Pi Audio media player."""
    async_add_entities([PiAudioMediaPlayer(entry.runtime_data)])


class PiAudioMediaPlayer(PiAudioEntity, MediaPlayerEntity):
    """What plays on the active chain of pi-audio."""

    _attr_name = None
    _attr_device_class = MediaPlayerDeviceClass.RECEIVER
    _attr_media_content_type = MediaType.MUSIC
    _attr_volume_step = 0.05
    _unrecorded_attributes = frozenset({"fft_settings"})

    def __init__(self, coordinator: PiAudioCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = coordinator.config_entry.entry_id

    @property
    def _chain(self) -> dict[str, Any]:
        return self.coordinator.active_chain or {}

    @property
    def _now_playing(self) -> dict[str, Any]:
        return self._chain.get("nowPlaying") or {}

    @property
    def _sources(self) -> dict[str, str]:
        """Source name shown in Home Assistant to pi-audio service name."""
        aliases = self.coordinator.config.get("serviceAliases", {})
        return {
            aliases.get(service, service): service
            for service in self.coordinator.config.get("mappings", {})
        }

    @property
    def state(self) -> MediaPlayerState:
        playback = self._now_playing.get("state")
        if playback == "playing":
            return MediaPlayerState.PLAYING
        if playback == "paused":
            return MediaPlayerState.PAUSED
        # Sources without now playing (Airplay): CamillaDSP runs while audio comes in
        if playback is None and self._chain.get("state") == "Running":
            return MediaPlayerState.PLAYING
        return MediaPlayerState.IDLE

    @property
    def supported_features(self) -> MediaPlayerEntityFeature:
        if TRANSPORT_SERVICES.intersection(self._chain.get("sources", [])):
            return BASE_FEATURES | TRANSPORT_FEATURES
        return BASE_FEATURES

    @property
    def volume_level(self) -> float | None:
        volume = self._chain.get("volume")
        if volume is None:
            return None
        return min(1.0, max(0.0, 1 - volume / MIN_VOLUME_DB))

    @property
    def source_list(self) -> list[str]:
        return list(self._sources)

    @property
    def source(self) -> str | None:
        running = self._chain.get("sources", [])
        service = SOURCE_SERVICES.get(self._now_playing.get("source"))
        if service not in running:
            service = running[0] if running else None
        return next(
            (name for name, value in self._sources.items() if value == service), service
        )

    @property
    def media_title(self) -> str | None:
        return self._now_playing.get("title")

    @property
    def media_artist(self) -> str | None:
        return self._now_playing.get("artist")

    @property
    def media_album_name(self) -> str | None:
        return self._now_playing.get("album")

    @property
    def media_image_url(self) -> str | None:
        url = self._now_playing.get("artworkUrl")
        if url and url.startswith("/"):
            return f"{self.coordinator.base_url}{url}"
        return url

    @property
    def media_duration(self) -> float | None:
        return self._now_playing.get("durationSec")

    @property
    def media_position(self) -> float | None:
        return self._now_playing.get("positionSec")

    @property
    def media_position_updated_at(self) -> datetime | None:
        if self._now_playing.get("positionSec") is None:
            return None
        return datetime.fromtimestamp(self._now_playing["positionAt"] / 1000, UTC)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """What the FFT visualizer card needs: the stream to open and how to draw."""
        return {
            "visualizer_device": CHAIN_VISUALIZER_DEVICES.get(self._chain.get("id")),
            "fft_settings": self.coordinator.data.get("fftSettings", {}).get("settings"),
        }

    async def async_select_source(self, source: str) -> None:
        await self.coordinator.async_post(
            "/api/hub/source", {"service": self._sources.get(source, source)}
        )

    async def async_set_volume_level(self, volume: float) -> None:
        await self.coordinator.async_post(
            "/api/hub/volume", {"volume": round(MIN_VOLUME_DB * (1 - volume))}
        )

    async def _async_transport(self, action: str) -> None:
        await self.coordinator.async_post("/api/hub/transport", {"action": action})

    async def async_media_play(self) -> None:
        await self._async_transport("play")

    async def async_media_pause(self) -> None:
        await self._async_transport("pause")

    async def async_media_stop(self) -> None:
        await self._async_transport("stop")

    async def async_media_next_track(self) -> None:
        await self._async_transport("next")

    async def async_media_previous_track(self) -> None:
        await self._async_transport("previous")
