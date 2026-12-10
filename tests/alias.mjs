// Lets `node --test` import app modules: maps "@/x" to the repo root and adds the .ts/.tsx extension
// that the Next.js bundler would otherwise resolve.
import { registerHooks } from 'node:module'
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = new URL('../', import.meta.url)

registerHooks({
  resolve(specifier, context, next) {
    let target = specifier.startsWith('@/') ? new URL(specifier.slice(2), root).href : specifier
    if ((specifier.startsWith('@/') || specifier.startsWith('.')) && !/\.[cm]?[jt]sx?$|\.json$/.test(target)) {
      const base = new URL(target, context.parentURL)
      const hit = ['.ts', '.tsx', '/index.ts'].map((ext) => fileURLToPath(base) + ext).find(existsSync)
      if (hit) target = pathToFileURL(hit).href
    }
    return next(target, context)
  },
})
