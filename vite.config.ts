import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    // @fft-visualizer/core's WASM chunk uses top-level await
    target: 'esnext',
    outDir: 'custom_components/pi_audio/frontend',
    emptyOutDir: true,
    lib: {
      entry: 'src/pi-audio-fft-card.ts',
      formats: ['es'],
      fileName: 'pi-audio-fft-card'
    }
  }
})
