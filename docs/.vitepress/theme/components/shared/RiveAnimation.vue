<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps<{
  src: string
  width: number
  height: number
  canvasClass?: string
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const isVisible = ref(false)
let riveInstance: any = null
let observer: IntersectionObserver | null = null

onMounted(async () => {
  if (!canvasRef.value) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !isVisible.value) {
          isVisible.value = true
          observer?.disconnect()
          initRive()
        }
      })
    },
    { threshold: 0.1 },
  )
  observer.observe(canvasRef.value)
})

async function initRive() {
  if (!canvasRef.value) return
  try {
    const { Rive, Layout, Fit, Alignment } = await import('@rive-app/canvas')
    riveInstance = new Rive({
      src: props.src,
      canvas: canvasRef.value,
      autoplay: true,
      layout: new Layout({ fit: Fit.Cover, alignment: Alignment.Center }),
      onLoad: () => {
        riveInstance?.resizeDrawingSurfaceToCanvas()
      },
    })
  } catch (e) {
    console.warn('Rive animation failed to load:', e)
  }
}

onUnmounted(() => {
  riveInstance?.cleanup()
  observer?.disconnect()
})
</script>

<template>
  <canvas
    ref="canvasRef"
    :class="canvasClass"
    :width="width"
    :height="height"
  />
</template>
