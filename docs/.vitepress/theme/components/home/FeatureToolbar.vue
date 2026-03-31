<script setup lang="ts">
import { ref } from 'vue'

const features = [
  { id: 'feature-dev-build', label: 'dev & build', icon: '⚡' },
  { id: 'feature-check', label: 'check', icon: '✓' },
  { id: 'feature-test', label: 'test', icon: '🧪' },
  { id: 'feature-run', label: 'run', icon: '▶' },
  { id: 'feature-pack', label: 'pack', icon: '📦' },
]

const activeFeature = ref('feature-dev-build')

const scrollToFeature = (id: string) => {
  activeFeature.value = id
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <nav class="wrapper sticky top-0 z-50 border-t bg-[var(--color-space)] border-b border-[#27272a]">
    <div class="flex items-center justify-center gap-1 py-3 px-4 overflow-x-auto">
      <button
        v-for="f in features"
        :key="f.id"
        :class="[
          'px-4 py-2 text-sm rounded-md transition-colors whitespace-nowrap',
          activeFeature === f.id ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white/80',
        ]"
        @click="scrollToFeature(f.id)"
      >
        {{ f.label }}
      </button>
    </div>
  </nav>
</template>
