import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // Use relative paths
  build: {
    assetsDir: 'assets',
    chunkSizeWarningLimit: 2000, // Suppress warnings for large chunks (Phaser is ~1.5MB)
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'phaser', test: /node_modules[\\/]phaser[\\/]/ }]
        }
      }
    }
  }
})
