<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { terminalTranscripts } from '../../data/terminal-transcripts'
import TerminalTranscript from './TerminalTranscript.vue'

const AUTO_ADVANCE_DELAY = 1500
const activeTab = ref(terminalTranscripts[0].id)
const autoPlayEnabled = ref(true)
let autoAdvanceTimeout: ReturnType<typeof setTimeout> | null = null
const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)
let observer: IntersectionObserver | null = null
const tabSequence = terminalTranscripts.map((t) => t.id)

const activeTranscript = computed(
  () => terminalTranscripts.find((t) => t.id === activeTab.value) ?? terminalTranscripts[0],
)

const goToNextTab = () => {
  const idx = tabSequence.indexOf(activeTab.value)
  activeTab.value = tabSequence[(idx + 1) % tabSequence.length]
}

const onAnimationComplete = () => {
  if (!autoPlayEnabled.value) return
  if (autoAdvanceTimeout) clearTimeout(autoAdvanceTimeout)
  autoAdvanceTimeout = setTimeout(goToNextTab, AUTO_ADVANCE_DELAY)
}

const onTabChange = (id: string) => {
  activeTab.value = id
  autoPlayEnabled.value = false
  if (autoAdvanceTimeout) { clearTimeout(autoAdvanceTimeout); autoAdvanceTimeout = null }
}

onMounted(() => {
  if (!sectionRef.value) return
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !isVisible.value) {
          isVisible.value = true
          observer?.disconnect()
        }
      })
    },
    { threshold: 0.2 },
  )
  observer.observe(sectionRef.value)
})

onUnmounted(() => {
  if (autoAdvanceTimeout) clearTimeout(autoAdvanceTimeout)
  observer?.disconnect()
})
</script>

<template>
  <section
    ref="sectionRef"
    class="wrapper border-t h-[40rem] terminal-background bg-cover bg-top flex justify-center pt-28 overflow-clip"
  >
    <div
      :class="[
        'self-stretch px-4 sm:px-8 py-5 sm:py-7 relative bg-[#111] rounded-tl-lg rounded-tr-lg inline-flex flex-col justify-start items-start gap-2 overflow-hidden w-[62rem] outline-1 outline-offset-[3px] outline-white/30',
        'transition-transform duration-1000',
        isVisible ? 'translate-y-0' : 'translate-y-24',
      ]"
      style="transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1)"
    >
      <template v-if="isVisible">
        <div class="w-full">
          <TerminalTranscript
            :key="activeTranscript.id"
            :transcript="activeTranscript"
            @complete="onAnimationComplete"
          />
        </div>
        <div
          :class="[
            'absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center p-1 rounded-md border border-white/10',
            'transition-transform duration-700 delay-300',
            isVisible ? 'translate-y-0' : 'translate-y-12',
          ]"
          style="transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1)"
        >
          <button
            v-for="transcript in terminalTranscripts"
            :key="transcript.id"
            :class="[
              'px-3 py-1.5 text-sm rounded transition-colors',
              activeTab === transcript.id ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white/80',
            ]"
            @click="onTabChange(transcript.id)"
          >
            {{ transcript.label }}
          </button>
        </div>
      </template>
    </div>
  </section>
</template>
