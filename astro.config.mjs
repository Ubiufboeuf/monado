/* eslint-disable no-undef */
// @ts-check
import { defineConfig } from 'astro/config'
import { readFileSync } from 'node:fs'

import preact from '@astrojs/preact'
import tailwindcss from '@tailwindcss/vite'

import vercel from '@astrojs/vercel'
import node from '@astrojs/node'

const isDev = true

export default defineConfig({
  integrations: [preact()],

  vite: {
    plugins: [tailwindcss()],

    ...(isDev && {
      server: {
        https: {
          cert: readFileSync('.cert/cert.pem'),
          key: readFileSync('.cert/key.pem')
        }
      }
    })
  },

  server: {
    host: true
  },
  
  output: 'server',
  adapter: node({ mode: 'standalone' })
})
