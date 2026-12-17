"""The Pi Audio integration."""

from __future__ import annotations

from homeassistant.const import Platform
from homeassistant.core import HomeAssistant

from .coordinator import PiAudioConfigEntry, PiAudioCoordinator

PLATFORMS = [Platform.MEDIA_PLAYER, Platform.SELECT]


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
