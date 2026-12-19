<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { buildGiscusDataUrl } from '../giscus-theme.mjs'

const props = defineProps<{ themeRev?: number }>()

const { isDark } = useData()
const route = useRoute()
const wrapEl = ref<HTMLElement | null>(null)
let synced = false
let syncTimer = 0

const initialTheme = computed(() => {
  void route.path
  if (typeof window !== 'undefined' && window.location.protocol === 'https:' && !localStorage.getItem('m3-seed-color')) {
    return `${window.location.origin}/giscus/material-${isDark.value ? 'dark' : 'light'}.css`
  }
  return isDark.value ? 'transparent_dark' : 'noborder_light'
})

function pushM3Theme() {
  clearTimeout(syncTimer)
  syncTimer = window.setTimeout(() => {
    const iframe = wrapEl.value?.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
    iframe?.contentWindow?.postMessage(
      { giscus: { setConfig: { theme: buildGiscusDataUrl(isDark.value) } } },
      'https://giscus.app'
    )
  }, 60)
}

function onWindowMessage(e: MessageEvent) {
  if (e.origin !== 'https://giscus.app' || typeof e.data !== 'object' || !e.data?.giscus || synced) return
  synced = true
  pushM3Theme()
}

watch(() => route.path, () => { synced = false })
watch([isDark, () => props.themeRev], pushM3Theme)

onMounted(() => {
  window.addEventListener('message', onWindowMessage)
  wrapEl.value?.addEventListener('load', pushM3Theme, true)
})

onBeforeUnmount(() => {
  clearTimeout(syncTimer)
  window.removeEventListener('message', onWindowMessage)
  wrapEl.value?.removeEventListener('load', pushM3Theme, true)
})
</script>

<template>
  <div ref="wrapEl">
    <div :key="route.path" class="giscus">
      <component
        :is="'script'"
        src="https://giscus.app/client.js"
        data-repo="ImMALWARE/wiki.malw.link"
        data-repo-id="R_kgDOPjI_cw"
        data-category="Комментарии Giscus"
        data-category-id="DIC_kwDOPjI_c84CuiwL"
        data-mapping="pathname"
        data-strict="1"
        data-reactions-enabled="1"
        data-emit-metadata="0"
        data-input-position="top"
        data-lang="ru"
        :data-theme="initialTheme"
        crossorigin="anonymous"
        async
      />
    </div>
  </div>
</template>
