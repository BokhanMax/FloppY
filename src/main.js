// Шрифти з власного домену (fontsource): Onest variable — усі товщини одним файлом,
// JetBrains Mono 500 — для версій
import '@fontsource-variable/onest'
import '@fontsource/jetbrains-mono/500.css'
import './assets/style.css'

import { ViteSSG } from 'vite-ssg'
import Floppy from './Floppy.vue'
import { routes, scrollBehavior } from './router'

import { createGtag } from 'vue-gtag'

// Повідомлення браузерів про невдалий динамічний import (Chrome, Safari, Firefox)
const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i

export const createApp = ViteSSG(
  Floppy,
  { routes, scrollBehavior },
  ({ app, router, isClient }) => {
    if (isClient) {
      const gtag = createGtag({ tagId: 'G-LVRGKFB5Y6' })
      app.use(gtag)

      // Після нового деплою старі чанки з /assets зникають, а відкрита вкладка ще посилається
      // на них. Тоді робимо повне завантаження сторінки — браузер отримає свіжий HTML.
      router.onError((err, to) => {
        if (!CHUNK_ERROR_RE.test(err?.message || '')) return
        const key = 'chunk-reload:' + to.fullPath
        // Захист від нескінченного перезавантаження, якщо чанк справді відсутній
        if (sessionStorage.getItem(key)) return
        sessionStorage.setItem(key, '1')
        window.location.assign(to.fullPath)
      })
    }
  },
)
