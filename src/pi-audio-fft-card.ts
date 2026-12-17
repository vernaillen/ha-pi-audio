import { createWebSocketFft, FFTVisualizer } from '@fft-visualizer/core'
import type { FFTVisualizerOptions, WebSocketFftEngine } from '@fft-visualizer/core'

interface CardConfig {
  entity: string
  // Base URL of pi-audio behind nginx (the audio stream is proxied there, not on the app port)
  url: string
  height?: number
  // Overrides on top of the FFT settings shared by pi-audio
  options?: FFTVisualizerOptions
}

interface Hass {
  states: Record<string, { state: string, attributes: Record<string, unknown> } | undefined>
}

// Same analysis as pi-audio's own visualizer pages
const FFT_BINS = 80
const FFT_OPTIONS = { bins: FFT_BINS, fftSize: 1024, startFreq: 100, endFreq: 18000, overlap: 0.5, autoReconnect: true }
const SILENCE = new Uint8Array(FFT_BINS)
// Frames of silence fed after the stream stops, so the bars fall instead of freezing
const FADE_FRAMES = 120

// pi-audio's FftVisualizerSettings keys that are visualizer options as they are
const SHARED_OPTIONS = [
  'bands', 'showPeaks', 'peakDecay', 'ledBars', 'lumiBars', 'radial', 'radialInnerRadius', 'barSpace',
  'reflexRatio', 'reflexAlpha', 'glow', 'rotation', 'gradient', 'gradientDirection', 'noiseFloor',
  'smoothing', 'stereo'
] as const

function toVisualizerOptions(settings: Record<string, unknown> = {}): FFTVisualizerOptions {
  const options: Record<string, unknown> = {}
  for (const key of SHARED_OPTIONS) {
    if (settings[key] !== undefined) options[key] = settings[key]
  }
  if (settings.barLevelColor !== undefined) options.colorMode = settings.barLevelColor ? 'bar-level' : 'gradient'
  return options
}

class PiAudioFftCard extends HTMLElement {
  private config?: CardConfig
  private container?: HTMLDivElement
  private status?: HTMLParagraphElement
  private idleReason = ''
  private connected = false
  private visualizer?: FFTVisualizer
  private engine?: WebSocketFftEngine
  private options: FFTVisualizerOptions = {}
  private optionsKey = ''
  private wantedUrl = ''
  private streamUrl = ''
  private fadeFrames = 0

  static getStubConfig() {
    return { entity: 'media_player.pi_audio', url: 'https://pi-audio.example.com' }
  }

  setConfig(config: CardConfig) {
    if (!config.entity) throw new Error('entity is required')
    if (!config.url) throw new Error('url is required')
    this.config = config
    this.applyHeight()
  }

  set hass(hass: Hass) {
    if (!this.config) return
    const entity = hass.states[this.config.entity]
    const device = entity?.attributes.visualizer_device

    let url = ''
    if (!entity) this.idleReason = `Entity ${this.config.entity} not found`
    else if (typeof device !== 'string') this.idleReason = `${this.config.entity} is not a Pi Audio media player`
    else this.idleReason = `Not playing (${entity.state})`
    if (entity?.state === 'playing' && typeof device === 'string') {
      const streamUrl = new URL('/audio-ws', this.config.url)
      streamUrl.protocol = streamUrl.protocol === 'http:' ? 'ws:' : 'wss:'
      streamUrl.searchParams.set('device', device)
      streamUrl.searchParams.set('optimized', 'true')
      url = streamUrl.href
    }
    this.wantedUrl = url

    const options = {
      ...toVisualizerOptions(entity?.attributes.fft_settings as Record<string, unknown> | undefined),
      ...this.config.options
    }
    const optionsKey = JSON.stringify(options)
    if (optionsKey !== this.optionsKey) {
      this.optionsKey = optionsKey
      this.options = options
      this.visualizer?.setOptions(options)
    }

    this.syncStream()
  }

  connectedCallback() {
    if (!this.shadowRoot) {
      const root = this.attachShadow({ mode: 'open' })
      root.innerHTML = `
        <style>
          :host { display: block; height: 100%; }
          ha-card { position: relative; height: 100%; overflow: hidden; }
          div { position: relative; height: 100%; min-height: 200px; }
          canvas { display: block; }
          p {
            position: absolute; inset: 0; margin: 0; display: flex; align-items: center; justify-content: center;
            padding: 16px; text-align: center; color: rgba(255, 255, 255, 0.5); pointer-events: none;
          }
        </style>
        <ha-card><div></div><p></p></ha-card>`
      this.container = root.querySelector('div')!
      this.status = root.querySelector('p')!
      this.applyHeight()
    }

    // The visualizer sizes its canvas to the parent, so create it once attached
    const canvas = document.createElement('canvas')
    this.container!.replaceChildren(canvas)
    this.visualizer = new FFTVisualizer(canvas, { ...this.options, mode: 'external' })
    this.engine = createWebSocketFft({
      ...FFT_OPTIONS,
      onConnectionChange: (connected) => {
        this.connected = connected
        this.showStatus()
      },
      onData: (mono, left, right) => {
        if (this.options.stereo) this.visualizer?.feedData(mono, left, right)
        else this.visualizer?.feedData(mono)
      }
    })

    document.addEventListener('visibilitychange', this.syncStream)
    this.syncStream()
  }

  disconnectedCallback() {
    document.removeEventListener('visibilitychange', this.syncStream)
    this.fadeFrames = 0
    this.streamUrl = ''
    this.engine?.free()
    this.engine = undefined
    this.visualizer?.destroy()
    this.visualizer = undefined
  }

  getCardSize() {
    return 4
  }

  getGridOptions() {
    return { columns: 12, rows: 4, min_rows: 2 }
  }

  private applyHeight() {
    if (!this.container) return
    const height = this.config?.height
    this.container.style.height = height ? `${height}px` : ''
    this.container.style.minHeight = height ? '0' : ''
  }

  // Stream only while the card is on screen and something plays: every open
  // stream is audio sent to this browser and an FFT computed in it
  private syncStream = () => {
    if (!this.engine) return
    const url = document.hidden ? '' : this.wantedUrl
    this.showStatus()
    if (url === this.streamUrl) return
    this.streamUrl = url
    if (url) {
      this.fadeFrames = 0
      this.engine.connect(url)
    } else {
      this.engine.disconnect()
      this.fadeFrames = FADE_FRAMES
      requestAnimationFrame(this.fade)
    }
  }

  // Say why there are no bars: nothing plays, or this browser can't open the stream
  private showStatus() {
    if (!this.status) return
    if (!this.wantedUrl) this.status.textContent = this.idleReason
    else if (this.connected) this.status.textContent = ''
    else this.status.textContent = `No connection to the audio stream at ${new URL(this.wantedUrl).host}`
  }

  private fade = () => {
    if (this.fadeFrames <= 0 || !this.visualizer) return
    this.fadeFrames--
    if (this.options.stereo) this.visualizer.feedData(SILENCE, SILENCE, SILENCE)
    else this.visualizer.feedData(SILENCE)
    requestAnimationFrame(this.fade)
  }
}

customElements.define('pi-audio-fft-card', PiAudioFftCard)

const cards = ((window as { customCards?: object[] }).customCards ??= [])
cards.push({
  type: 'pi-audio-fft-card',
  name: 'Pi Audio FFT visualizer',
  description: 'Live spectrum of what plays on pi-audio'
})
