<script setup>
import { Content, useData, useRoute } from 'vitepress'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Comments from './components/comments.vue'
import BackdropAnimation from './components/main_mountains.vue'
import SearchDialog from './components/SearchDialog.vue'

const { page, frontmatter, theme, site, isDark } = useData()
const route = useRoute()

const drawerOpen = ref(false)
const searchOpen = ref(false)
const paletteOpen = ref(false)
const colorInputEl = ref(null)
const sidebarEl = ref(null)
const activeColor = ref('')
const themeRev = ref(0)
const mounted = ref(false)
const toc = ref([])
const activeHash = ref('')
let beerUi = null
let scrollRaf = 0
const dateFmt = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })

const PALETTE = [
  { name: 'Синий', hex: '#3e63dd' },
  { name: 'Фиолетовый', hex: '#6750a4' },
  { name: 'Бирюзовый', hex: '#006a6a' },
  { name: 'Зелёный', hex: '#386a20' },
  { name: 'Янтарный', hex: '#984716' },
  { name: 'Розовый', hex: '#984061' }
]

const SOCIAL_ICONS = {
  github: 'M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z',
  discord: 'M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.7 19.7 0 0 0 3.67 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.23 2a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z',
  telegram: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.64 6.8-1.56 7.36c-.12.52-.43.65-.86.4l-2.38-1.76-1.15 1.11c-.13.13-.24.24-.49.24l.17-2.43 4.43-4c.19-.17-.04-.27-.3-.1l-5.48 3.45-2.36-.74c-.51-.16-.52-.51.11-.76l9.22-3.55c.43-.16.8.1.66.78Z'
}

const isHome = computed(() => frontmatter.value.layout === 'home')
const hasMountains = computed(() => isHome.value || page.value.isNotFound)
const showSidebar = computed(() => !isHome.value && !page.value.isNotFound)

const flatLinks = computed(() =>
  (theme.value.sidebar || []).flatMap(g => g.items || [])
)

const normalize = p => (p || '').replace(/\.html$/, '').replace(/\/$/, '') || '/'
const isActive = link => normalize(route.path) === normalize(link)

const prevNext = computed(() => {
  const idx = flatLinks.value.findIndex(i => isActive(i.link))
  return {
    prev: idx > 0 ? flatLinks.value[idx - 1] : null,
    next: idx >= 0 && idx < flatLinks.value.length - 1 ? flatLinks.value[idx + 1] : null
  }
})

const editUrl = computed(() =>
  theme.value.editLink?.pattern && page.value.filePath
    ? theme.value.editLink.pattern.replace(':path', page.value.filePath)
    : ''
)

const updatedText = computed(() =>
  mounted.value && page.value.lastUpdated ? dateFmt.format(new Date(page.value.lastUpdated)) : ''
)

const darkSwitchLabel = computed(() =>
  mounted.value && isDark.value ? theme.value.lightModeSwitchTitle : theme.value.darkModeSwitchTitle
)

function syncRootBg() {
  document.documentElement.style.backgroundColor = getComputedStyle(document.body).getPropertyValue('--background').trim()
}

function syncMode(dark, notify = true) {
  document.documentElement.classList.toggle('dark', dark)
  document.body.classList.toggle('dark', dark)
  document.body.classList.toggle('light', !dark)
  beerUi?.('mode', dark ? 'dark' : 'light')
  syncRootBg()
  if (notify) themeRev.value++
}

async function applyThemeColor(hex) {
  activeColor.value = hex
  paletteOpen.value = false
  if (hex) {
    localStorage.setItem('m3-seed-color', hex)
    if (beerUi) await beerUi('theme', hex)
  } else {
    localStorage.removeItem('m3-seed-color')
    document.body.removeAttribute('style')
  }
  syncRootBg()
  themeRev.value++
}

function toggleDark() {
  const apply = () => {
    isDark.value = !isDark.value
    syncMode(isDark.value)
  }
  if (!document.startViewTransition) return apply()
  document.startViewTransition(async () => {
    apply()
    await nextTick()
  })
}

function collectToc() {
  toc.value = [...document.querySelectorAll('.vp-doc h2[id], .vp-doc h3[id]')].map(el => ({
    id: el.id,
    text: el.textContent.replace(/^#\s*|\s*#$/g, '').trim(),
    level: Number(el.tagName[1]),
    el
  }))
  updateActiveHash()
}

function updateActiveHash() {
  let current = ''
  for (const item of toc.value) {
    if (item.el.getBoundingClientRect().top <= 115) current = item.id
  }
  activeHash.value = current || toc.value[0]?.id || ''
}

function onScroll() {
  if (!toc.value.length || scrollRaf) return
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = 0
    updateActiveHash()
  })
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onDocClick(e) {
  if (paletteOpen.value && !e.target.closest('.wiki-palette-wrap')) paletteOpen.value = false
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    drawerOpen.value = false
    paletteOpen.value = false
  }
}

watch(() => route.path, () => {
  drawerOpen.value = false
  nextTick(() => {
    collectToc()
    sidebarEl.value?.querySelector('.wiki-nav-link.active')?.scrollIntoView({ block: 'nearest' })
  })
})

onMounted(async () => {
  mounted.value = true
  syncMode(isDark.value, false)
  const [{ ui }] = await Promise.all([import('beercss'), import('material-dynamic-colors')])
  beerUi = ui
  beerUi('mode', isDark.value ? 'dark' : 'light')
  const saved = localStorage.getItem('m3-seed-color')
  if (saved) {
    activeColor.value = saved
    await beerUi('theme', saved)
    syncRootBg()
  }
  themeRev.value++
  collectToc()
  sidebarEl.value?.querySelector('.wiki-nav-link.active')?.scrollIntoView({ block: 'nearest' })
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('click', onDocClick)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(scrollRaf)
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('click', onDocClick)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="wiki-shell" :class="{ 'has-mountains': hasMountains }">
    <ClientOnly>
      <BackdropAnimation v-if="hasMountains" />
    </ClientOnly>

    <header class="wiki-appbar">
      <div class="wiki-appbar-inner">
        <button
          class="circle transparent"
          :class="{ 'wiki-hide-desktop': showSidebar }"
          aria-label="Меню"
          @click="drawerOpen = true"
        >
          <i>menu</i>
        </button>

        <a href="/" class="wiki-brand">
          <img v-if="theme.logo" :src="theme.logo" class="wiki-brand-logo" alt="">
          <span class="wiki-brand-title">{{ theme.siteTitle || site.title }}</span>
        </a>

        <div class="wiki-spacer"></div>

        <button class="wiki-search-trigger wiki-hide-mobile" @click="searchOpen = true">
          <i>search</i>
          <span>Поиск</span>
          <span class="wiki-search-shortcut">Ctrl K</span>
        </button>
        <button class="circle transparent wiki-only-mobile" aria-label="Поиск" @click="searchOpen = true">
          <i>search</i>
        </button>

        <div class="wiki-palette-wrap" data-ui="">
          <button class="circle transparent" aria-label="Цвет темы" @click.stop="paletteOpen = !paletteOpen">
            <i>palette</i>
            <div v-if="!paletteOpen" class="tooltip bottom">Цвет темы</div>
          </button>
          <input
            ref="colorInputEl"
            type="color"
            class="wiki-hidden-color"
            :value="activeColor || '#3e63dd'"
            @input="e => applyThemeColor(e.target.value)"
          >
          <menu class="left no-wrap wiki-palette-menu" :class="{ active: paletteOpen }">
            <li v-for="c in PALETTE" :key="c.hex" @click="applyThemeColor(c.hex)">
              <span class="wiki-swatch" :style="{ background: c.hex }"></span>
              <span class="max">{{ c.name }}</span>
              <i v-if="activeColor === c.hex">check</i>
            </li>
            <li @click="colorInputEl?.click()">
              <i>colorize</i>
              <span class="max">Свой цвет</span>
            </li>
            <li v-if="activeColor" @click="applyThemeColor('')">
              <i>restart_alt</i>
              <span class="max">По умолчанию</span>
            </li>
          </menu>
        </div>

        <button
          class="circle transparent"
          :aria-label="darkSwitchLabel"
          @click="toggleDark"
        >
          <i class="wiki-icon-light">light_mode</i>
          <i class="wiki-icon-dark">dark_mode</i>
          <div class="tooltip bottom">{{ darkSwitchLabel }}</div>
        </button>

        <a
          v-for="s in theme.socialLinks"
          :key="s.link"
          :href="s.link"
          target="_blank"
          rel="noopener noreferrer"
          class="button circle transparent wiki-hide-mobile"
          :aria-label="s.icon"
        >
          <svg v-if="SOCIAL_ICONS[s.icon]" class="wiki-social-svg" viewBox="0 0 24 24" fill="currentColor"><path :d="SOCIAL_ICONS[s.icon]" /></svg>
        </a>
      </div>
    </header>

    <div class="overlay wiki-scrim" :class="{ active: drawerOpen }" @click="drawerOpen = false"></div>
    <dialog class="left wiki-mobile-drawer" :class="{ active: drawerOpen }">
      <div class="wiki-mobile-drawer-head">
        <a href="/" class="wiki-brand" @click="drawerOpen = false">
          <img v-if="theme.logo" :src="theme.logo" class="wiki-brand-logo" alt="">
          <span class="wiki-brand-title">{{ theme.siteTitle || site.title }}</span>
        </a>
        <button class="circle transparent" aria-label="Закрыть" @click="drawerOpen = false">
          <i>close</i>
        </button>
      </div>
      <div class="wiki-mobile-drawer-body">
        <details v-for="group in theme.sidebar" :key="group.text" open class="wiki-nav-group">
          <summary>{{ group.text }}</summary>
          <div class="wiki-nav-items">
            <a
              v-for="item in group.items"
              :key="item.link"
              :href="item.link"
              class="wiki-nav-link"
              :class="{ active: isActive(item.link) }"
              @click="drawerOpen = false"
            >
              {{ item.text }}
            </a>
          </div>
        </details>
        <div class="divider small-margin"></div>
        <div class="wiki-drawer-socials">
          <a
            v-for="s in theme.socialLinks"
            :key="s.link"
            :href="s.link"
            target="_blank"
            rel="noopener noreferrer"
            class="button circle transparent"
            :aria-label="s.icon"
          >
            <svg v-if="SOCIAL_ICONS[s.icon]" class="wiki-social-svg" viewBox="0 0 24 24" fill="currentColor"><path :d="SOCIAL_ICONS[s.icon]" /></svg>
          </a>
        </div>
      </div>
    </dialog>

    <SearchDialog :open="searchOpen" @open="searchOpen = true" @close="searchOpen = false" />

    <div class="wiki-body" :class="{ 'with-sidebar': showSidebar }">
      <aside v-if="showSidebar" ref="sidebarEl" class="wiki-sidebar">
        <details v-for="group in theme.sidebar" :key="group.text" open class="wiki-nav-group">
          <summary>{{ group.text }}</summary>
          <div class="wiki-nav-items">
            <a
              v-for="item in group.items"
              :key="item.link"
              :href="item.link"
              class="wiki-nav-link"
              :class="{ active: isActive(item.link) }"
            >
              {{ item.text }}
            </a>
          </div>
        </details>
      </aside>

      <main class="wiki-main">
        <div v-if="page.isNotFound" class="wiki-404">
          <article class="round large-padding center-align wiki-glass-card">
            <i class="extra primary-text">explore_off</i>
            <h2 class="bold no-margin">404</h2>
            <h5>{{ theme.notFound?.title || 'Страница не найдена' }}</h5>
            <p class="opacity">{{ theme.notFound?.quote }}</p>
            <div class="small-space"></div>
            <nav class="center-align">
              <a href="/" class="button round">
                <i>home</i>
                <span>{{ theme.notFound?.linkText || 'Вернуться на главную' }}</span>
              </a>
            </nav>
          </article>
        </div>

        <div v-else-if="isHome" class="wiki-home-wrap">
          <section v-if="frontmatter.hero" class="wiki-hero center-align">
            <img
              v-if="frontmatter.hero.image?.src"
              :src="frontmatter.hero.image.src"
              class="wiki-hero-img"
              alt=""
            >
            <h1 class="wiki-hero-title">{{ frontmatter.hero.name }}</h1>
            <p v-if="frontmatter.hero.tagline" class="wiki-hero-tagline">{{ frontmatter.hero.tagline }}</p>
            <nav v-if="frontmatter.hero.actions?.length" class="center-align wrap wiki-hero-actions">
              <a
                v-for="act in frontmatter.hero.actions"
                :key="act.link"
                :href="act.link"
                :target="act.link.startsWith('http') ? '_blank' : undefined"
                :rel="act.link.startsWith('http') ? 'noopener noreferrer' : undefined"
                class="button round"
                :class="act.theme === 'brand' ? '' : 'fill'"
              >
                <span>{{ act.text }}</span>
              </a>
            </nav>
          </section>

          <article class="round large-padding wiki-home-card">
            <Content class="vp-doc wiki-home-doc" />
          </article>
        </div>

        <div v-else class="wiki-doc-shell">
          <div class="wiki-doc-col">
            <article v-if="frontmatter.errorCode" class="round center-align wiki-doc-card wiki-error-card">
              <div class="wiki-error-code">{{ frontmatter.errorCode }}</div>
              <h1 class="wiki-error-title">{{ frontmatter.title }}</h1>
              <Content class="vp-doc wiki-error-body" />
              <nav class="center-align wiki-error-actions">
                <a href="/" class="button round">
                  <i>home</i>
                  <span>{{ theme.notFound?.linkText || 'Вернуться на главную' }}</span>
                </a>
              </nav>
            </article>

            <article v-else class="round wiki-doc-card">
              <Content class="vp-doc" />

              <div class="divider medium-margin"></div>

              <div class="wiki-doc-meta">
                <a
                  v-if="editUrl"
                  :href="editUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="chip round"
                >
                  <i>edit</i>
                  <span>{{ theme.editLink?.text || 'Редактировать страницу на GitHub' }}</span>
                </a>
                <span v-if="updatedText" class="wiki-updated">
                  <i>schedule</i>
                  <span>{{ theme.lastUpdated?.text || 'Последнее обновление' }}: {{ updatedText }}</span>
                </span>
              </div>
            </article>

            <div v-if="prevNext.prev || prevNext.next" class="grid wiki-prev-next">
              <div class="s12 m6">
                <a v-if="prevNext.prev" :href="prevNext.prev.link" class="wiki-pager-link">
                  <article class="border round wave">
                    <div class="wiki-pager-label">
                      <i>arrow_back</i>
                      <span>{{ theme.docFooter?.prev || 'Предыдущая страница' }}</span>
                    </div>
                    <div class="wiki-pager-title">{{ prevNext.prev.text }}</div>
                  </article>
                </a>
              </div>
              <div class="s12 m6">
                <a v-if="prevNext.next" :href="prevNext.next.link" class="wiki-pager-link">
                  <article class="border round wave right-align">
                    <div class="wiki-pager-label right">
                      <span>{{ theme.docFooter?.next || 'Следующая страница' }}</span>
                      <i>arrow_forward</i>
                    </div>
                    <div class="wiki-pager-title">{{ prevNext.next.text }}</div>
                  </article>
                </a>
              </div>
            </div>

            <ClientOnly>
              <article class="round wiki-comments-card">
                <Comments :theme-rev="themeRev" />
              </article>
            </ClientOnly>
          </div>

          <aside v-if="toc.length && !frontmatter.errorCode" class="wiki-toc">
            <div class="wiki-toc-title">
              {{ theme.outline?.label || 'На этой странице' }}
            </div>
            <ul class="wiki-toc-list">
              <li v-for="item in toc" :key="item.id" :class="{ 'wiki-toc-sub': item.level > 2 }">
                <a :href="'#' + item.id" :class="{ active: activeHash === item.id }">
                  {{ item.text }}
                </a>
              </li>
            </ul>
            <button class="chip round transparent wiki-top-btn" @click="scrollTop">
              <i>arrow_upward</i>
              <span>{{ theme.returnToTopLabel || 'Наверх' }}</span>
            </button>
          </aside>
        </div>
      </main>
    </div>
  </div>
</template>
