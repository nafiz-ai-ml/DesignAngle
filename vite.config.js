import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Serves static multi-page demo folders inside Public/ (e.g. /travel-agency/, /plumbing/)
function staticDemoFolderPlugin() {
  const demoFolders = ['/travel-agency', '/plumbing', '/restaurant', '/restaurant-bd']
  return {
    name: 'static-demo-folders',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0]
        if (demoFolders.includes(url)) {
          res.writeHead(302, { Location: `${url}/` })
          res.end()
          return
        }
        const matched = demoFolders.find((f) => url === `${f}/`)
        if (matched) {
          const indexPath = path.resolve(process.cwd(), 'Public', matched.slice(1), 'index.html')
          if (fs.existsSync(indexPath)) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(fs.readFileSync(indexPath))
            return
          }
        }
        next()
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), staticDemoFolderPlugin()],
  publicDir: 'Public',
  server: {
    port: 3000,
    host: true
  }
})
