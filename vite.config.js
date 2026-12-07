import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // The prerender build bundles its packages, because some (react-icons) can't be loaded directly by Node.
  ssr: { noExternal: true },
})
