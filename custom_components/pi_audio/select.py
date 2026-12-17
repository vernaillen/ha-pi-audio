"""DAC select for Pi Audio."""

from __future__ import annotations

from homeassistant.components.select import SelectEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import CHAIN_SOUNDCARDS
from .coordinator import PiAudioConfigEntry, PiAudioCoordinator
from .entity import PiAudioEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: PiAudioConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the Pi Audio DAC select."""
    async_add_entities([PiAudioDacSelect(entry.runtime_data)])


class PiAudioDacSelect(PiAudioEntity, SelectEntity):
    """The DAC (CamillaDSP chain) pi-audio treats as active."""

    _attr_translation_key = "dac"

    def __init__(self, coordinator: PiAudioCoordinator) -> None:
        super().__init__(coordinator)
        self._attr_unique_id = f"{coordinator.config_entry.entry_id}_dac"

    @property
    def _dacs(self) -> dict[str, str]:
        """DAC name shown in Home Assistant to soundcard id, for the DACs with a source."""
        config = self.coordinator.config
        aliases = config.get("soundcardAliases", {})
        in_use = set(config.get("mappings", {}).values())
        return {
            aliases.get(soundcard, soundcard): soundcard
            for soundcard in CHAIN_SOUNDCARDS.values()
            if soundcard in in_use
        }

    @property
    def options(self) -> list[str]:
        return list(self._dacs)

    @property
    def current_option(self) -> str | None:
        chain_id = self.coordinator.data.get("activeChain", {}).get("chainId")
        soundcard = CHAIN_SOUNDCARDS.get(chain_id)
        return next(
            (name for name, value in self._dacs.items() if value == soundcard), None
        )

    async def async_select_option(self, option: str) -> None:
        await self.coordinator.async_post(
            "/api/active-soundcard", {"soundcardId": self._dacs[option]}
        )
