"""Constants for the Pi Audio integration."""

DOMAIN = "pi_audio"

DEFAULT_PORT = 4444

PING_INTERVAL = 5
RECONNECT_DELAY = 10
REQUEST_TIMEOUT = 10

# pi-audio's volume slider runs from -60 to 0 dB
MIN_VOLUME_DB = -60

# Mirrors CHAINS in pi-audio's shared/chains.ts; the API doesn't expose it
CHAIN_SOUNDCARDS = {1: "hw:v15", 2: "hw:DAC", 3: "hw:M4"}
# Audio-streamer device carrying each chain's output, for the FFT visualizer card
CHAIN_VISUALIZER_DEVICES = {1: "postdsp", 2: "postdsp2", 3: "postdsp3"}

# Mirrors SERVICE_SOURCE in pi-audio's server/utils/now-playing.ts
SOURCE_SERVICES = {
    "lms": "squeezelite",
    "spotify": "raspotify",
    "roon": "roonbridge",
    "tidal": "tidal-connect",
    "stagelinq": "denon-input",
}

# Sources pi-audio can send play/pause/next/previous to
TRANSPORT_SERVICES = {"squeezelite", "roonbridge"}
