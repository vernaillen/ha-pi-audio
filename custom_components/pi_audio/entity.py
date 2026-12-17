"""Base entity for Pi Audio."""

from __future__ import annotations

from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import PiAudioCoordinator


class PiAudioEntity(CoordinatorEntity[PiAudioCoordinator]):
    """An entity on the Pi Audio device."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: PiAudioCoordinator) -> None:
        super().__init__(coordinator)
        entry = coordinator.config_entry
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            manufacturer="pi-audio",
            configuration_url=coordinator.base_url,
        )

    @property
    def available(self) -> bool:
        return self.coordinator.connected
