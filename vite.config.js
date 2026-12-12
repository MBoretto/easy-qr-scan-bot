import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolveBuildCommit } from './src/buildInfo.js'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  // Vite only exposes VITE_* variables to the client. Copy Netlify's
  // COMMIT_REF (or a local fallback) into VITE_GIT_COMMIT before env load.
  if (!process.env.VITE_GIT_COMMIT || !process.env.VITE_GIT_COMMIT.trim()) {
    process.env.VITE_GIT_COMMIT = resolveBuildCommit(
      process.env.VITE_GIT_COMMIT,
      process.env.COMMIT_REF,
      command === 'serve',
    )
  }

  return {
    plugins: [vue()],
  }
})
