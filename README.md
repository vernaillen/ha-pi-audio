# Pi Audio for Home Assistant

Custom integration that controls [pi-audio](https://github.com/vernaillen/pi-audio) from Home Assistant.

## Entities

- **Media player "Pi Audio"**: follows the active chain. Source selection (Lyrion, Roon, Tidal, Airplay, Spotify, Denon DJ), volume, now playing with artwork, and play/pause/stop/next/previous for the sources pi-audio can control (Lyrion and Roon).
- **Select "DAC"**: the active DAC (DragonFly, Meridian Explorer²). Choosing one is a manual selection in pi-audio.

Source and DAC names come from the aliases set in pi-audio.

## Install

HACS → Custom repositories → add this repo as type *Integration*, install "Pi Audio" and restart Home Assistant. Or copy `custom_components/pi_audio` into the `custom_components` folder of your Home Assistant config.

Then: Settings → Devices & services → Add integration → Pi Audio, and enter the host and port of the pi-audio server.

## How it works

State is pushed over pi-audio's hub WebSocket (`/api/hub/ws`); commands go to its REST API (`/api/hub/source`, `/api/hub/volume`, `/api/hub/transport`, `/api/active-soundcard`). Home Assistant stays connected as a hub client, so pi-audio's hub pollers keep running.

Volume maps Home Assistant's 0–100% to -60–0 dB in CamillaDSP, the range of pi-audio's own slider.
