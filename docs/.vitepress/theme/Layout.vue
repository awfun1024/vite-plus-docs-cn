<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { nextTick, onUnmounted, watch } from 'vue'
import Home from './layouts/Home.vue'
import Footer from './components/Footer.vue'

const { frontmatter, isDark } = useData()
const { Layout: BaseLayout } = DefaultTheme

let homeHeaderObserver: MutationObserver | null = null

const syncHomeThemeOverride = async () => {
  if (typeof document === 'undefined') return

  const isHome = frontmatter.value?.layout === 'home'
  const root = document.documentElement

  if (isHome) {
    root.setAttribute('data-theme', 'light')
  } else {
    root.removeAttribute('data-theme')
  }

  await nextTick()
}

watch(
  [() => frontmatter.value?.layout, () => isDark.value],
  () => { void syncHomeThemeOverride() },
  { immediate: true },
)

onUnmounted(() => {
  homeHeaderObserver?.disconnect()
  homeHeaderObserver = null
})
</script>

<template>
  <div v-if="frontmatter.layout === 'home'" class="marketing-layout">
    <Home />
    <Footer />
  </div>
  <BaseLayout v-else />
</template>
