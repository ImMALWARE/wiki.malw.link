<script setup>
import localSearchIndex from '@localSearchIndex'
import MiniSearch from 'minisearch'
import { useData, useRouter } from 'vitepress'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['open', 'close'])

const { localeIndex } = useData()
const router = useRouter()
const inputEl = ref(null)
const listEl = ref(null)
const query = ref('')
const selected = ref(0)
const index = shallowRef(null)
let loading = null

function loadIndex() {
  if (index.value) return Promise.resolve()
  return (loading ??= localSearchIndex[localeIndex.value]?.().then(m => {
    if (m?.default) {
      index.value = MiniSearch.loadJSON(m.default, {
        fields: ['title', 'titles', 'text'],
        storeFields: ['title', 'titles'],
        searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } }
      })
    }
  }).catch(() => { loading = null }))
}

const results = computed(() => {
  const q = query.value.trim()
  return index.value && q ? index.value.search(q).slice(0, 14) : []
})

watch(() => props.open, async open => {
  if (!open) return
  await loadIndex()
  await nextTick()
  inputEl.value?.focus()
})

watch(query, () => { selected.value = 0 })

watch(selected, () => {
  nextTick(() => listEl.value?.querySelector('.wiki-search-item.active')?.scrollIntoView({ block: 'nearest' }))
})

function go(id) {
  emit('close')
  query.value = ''
  router.go(id)
}

function onKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    emit(props.open ? 'close' : 'open')
    return
  }
  if (!props.open) return
  const len = results.value.length
  if (e.key === 'Escape') emit('close')
  else if (e.key === 'ArrowDown' && len) {
    e.preventDefault()
    selected.value = (selected.value + 1) % len
  } else if (e.key === 'ArrowUp' && len) {
    e.preventDefault()
    selected.value = (selected.value - 1 + len) % len
  } else if (e.key === 'Enter' && results.value[selected.value]) {
    e.preventDefault()
    go(results.value[selected.value].id)
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="overlay wiki-scrim" :class="{ active: open }" @click="emit('close')"></div>
  <dialog class="wiki-search-dialog" :class="{ active: open }">
    <div class="wiki-search-bar">
      <i>search</i>
      <input
        ref="inputEl"
        v-model="query"
        type="search"
        placeholder="Поиск по статьям..."
        autocomplete="off"
      >
      <button v-if="query" class="circle transparent small" aria-label="Очистить" @click="query = ''; inputEl?.focus()">
        <i>close</i>
      </button>
      <button class="chip small round transparent" @click="emit('close')">Esc</button>
    </div>

    <div v-if="results.length" ref="listEl" class="wiki-search-results">
      <a
        v-for="(item, idx) in results"
        :key="item.id"
        :href="item.id"
        class="wiki-search-item"
        :class="{ active: idx === selected }"
        @click.prevent="go(item.id)"
        @mouseenter="selected = idx"
      >
        <i>article</i>
        <div class="wiki-search-item-text">
          <div class="wiki-search-item-title">{{ item.title }}</div>
          <div v-if="item.titles?.length" class="wiki-search-item-path">
            {{ item.titles.join(' › ') }}
          </div>
        </div>
        <i class="wiki-search-arrow">keyboard_return</i>
      </a>
    </div>
    <div v-else-if="query.trim()" class="wiki-search-empty">
      <i>search_off</i>
      <span>Ничего не найдено</span>
    </div>
  </dialog>
</template>
