<script setup>
import DefaultTheme from 'vitepress/theme'
import Comments from './components/comments.vue'
import BackdropAnimation from './components/main_mountains.vue'
import { useData } from 'vitepress'
import { nextTick, provide } from 'vue'

const { Layout } = DefaultTheme
const { isDark, page } = useData()

provide('toggle-appearance', () => {
  if (!document.startViewTransition) {
    isDark.value = !isDark.value
    return
  }

  document.startViewTransition(async () => {
    isDark.value = !isDark.value
    await nextTick()
  })
})
</script>

<template>
  <Layout>
    <template #layout-top>
      <BackdropAnimation v-if="page.isNotFound" />
    </template>
    <template #doc-after>
      <Comments />
    </template>
  </Layout>
</template>