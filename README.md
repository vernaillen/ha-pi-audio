# Pi Audio for Home Assistant

Custom integration that controls [pi-audio](https://github.com/vernaillen/pi-audio) from Home Assistant.

## Entities

- **Media player "Pi Audio"**: follows the active chain. Source selection (Lyrion, Roon, Tidal, Airplay, Spotify, Denon DJ), volume, now playing with artwork, and play/pause/stop/next/previous for the sources pi-audio can control (Lyrion and Roon).
- **Select "DAC"**: the active DAC (DragonFly, Meridian Explorer²). Choosing one is a manual selection in pi-audio.

Source and DAC names come from the aliases set in pi-audio.

## Install

HACS → Custom repositories → add this repo as type *Integration*, install "Pi Audio" and restart Home Assistant. Or copy `custom_components/pi_audio` into the `custom_components` folder of your Home Assistant config.

Then: Settings → Devices & services → Add integration → Pi Audio, and enter the host and port of the pi-audio server.

## FFT visualizer card

The integration ships a dashboard card that draws the live spectrum of the active DAC with [`@fft-visualizer/core`](https://github.com/harmonics-audio/fft-visualizer). It is loaded automatically, no dashboard resource to add.

```yaml
type: custom:pi-audio-fft-card
entity: media_player.pi_audio
url: https://pi.example.com
```

- `url`: the address of pi-audio behind nginx, which proxies the audio stream at `/audio-ws`. When Home Assistant is opened over https, this has to be https too.
- `height` (optional): fixed height in pixels. Without it the card fills its grid cell, at least 200 px.
- `options` (optional): [visualizer options](https://github.com/harmonics-audio/fft-visualizer/tree/main/packages/core#options) that override the FFT settings chosen in pi-audio, e.g. `options: { radial: true }`.

The browser showing the card opens the audio stream itself and computes the FFT locally, so it must be able to reach `url`. The stream only runs while the card is on screen and the media player is playing. The look follows pi-audio's shared FFT settings and presets.

After changing `src/pi-audio-fft-card.ts`, run `pnpm build` and commit the result in `custom_components/pi_audio/frontend`: HACS installs the repo as is.

## How it works

State is pushed over pi-audio's hub WebSocket (`/api/hub/ws`); commands go to its REST API (`/api/hub/source`, `/api/hub/volume`, `/api/hub/transport`, `/api/active-soundcard`). Home Assistant stays connected as a hub client, so pi-audio's hub pollers keep running.

Volume maps Home Assistant's 0–100% to -60–0 dB in CamillaDSP, the range of pi-audio's own slider.
