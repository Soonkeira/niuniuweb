#!/usr/bin/env node
// Bundle wish-tree-src/app.js (+ Three.js) into public/assets/wish-tree.js.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import esbuild from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const ENTRY = path.join(ROOT, 'wish-tree-src', 'app.js')
const OUT = path.join(ROOT, 'public', 'assets', 'wish-tree.js')
const THREE_LICENSE = path.join(ROOT, 'node_modules', 'three', 'LICENSE')

const res = esbuild.buildSync({
  entryPoints: [ENTRY],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: true,
  legalComments: 'inline',
  write: false,
})

const banner = fs.existsSync(THREE_LICENSE)
  ? `/* Three.js License:\n${fs.readFileSync(THREE_LICENSE, 'utf8').trim()}\n*/\n`
  : ''

fs.writeFileSync(OUT, banner + res.outputFiles[0].text, 'utf8')
const size = fs.statSync(OUT).size
console.log(`Built public/assets/wish-tree.js (${(size / 1024).toFixed(1)} KB)`)
