<script setup lang="ts">
import RiveAnimation from '../shared/RiveAnimation.vue'
</script>

<template>
  <div class="wrapper md:border-none mt-10 md:mt-0">
    <ClientOnly>
      <RiveAnimation
        src="/assets/animations/masthead.riv"
        :width="1280"
        :height="580"
        canvas-class="w-full"
      />
    </ClientOnly>
  </div>
</template>
