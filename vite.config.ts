import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

const rootDir = fileURLToPath(new URL(".", import.meta.url))

const WINDOW_TOP_SAFE =
  "(function(){try{return window.top.document&&window.top}catch(e){return window}})()"

function livephotoskitIframeSafePlugin(): Plugin {
  return {
    name: "livephotoskit-iframe-safe",
    transform(code, id) {
      if (id.includes("livephotoskit")) {
        return {
          code: code.replace(/window\.top/g, WINDOW_TOP_SAFE),
          map: null,
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [livephotoskitIframeSafePlugin(), react()],
  publicDir: "static",
  resolve: {
    alias: {
      src: path.resolve(rootDir, "src"),
    },
    extensions: [".mjs", ".ts", ".tsx", ".mts", ".js", ".jsx", ".json"],
  },
  css: {
    preprocessorOptions: {
      scss: {
        includePaths: [path.resolve(rootDir, "node_modules/bootstrap/scss")],
      },
      sass: {
        includePaths: [path.resolve(rootDir, "node_modules/bootstrap/scss")],
      },
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      plugins: [
        {
          name: "livephotoskit-esbuild-iframe-safe",
          setup(build) {
            build.onLoad({ filter: /livephotoskit\.js$/ }, async args => {
              const contents = await fs.promises.readFile(args.path, "utf8")
              return {
                contents: contents.replace(/window\.top/g, WINDOW_TOP_SAFE),
                loader: "js",
              }
            })
          },
        },
      ],
    },
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
  },
})
