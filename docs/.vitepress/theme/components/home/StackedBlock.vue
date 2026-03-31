<script setup lang="ts">
defineProps<{ src: string; alt: string; href?: string }>()
</script>

<template>
  <li v-if="!href">
    <img loading="lazy" :src="src" :alt="alt" />
  </li>
  <a v-else :href="href" target="_blank" rel="noopener noreferrer">
    <img loading="lazy" :src="src" :alt="alt" />
  </a>
</template>
