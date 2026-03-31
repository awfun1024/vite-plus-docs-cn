<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type { TerminalTranscript } from '../../data/terminal-transcripts'

const props = defineProps<{ transcript: TerminalTranscript }>()
const emit = defineEmits<{ complete: [] }>()

const typedCommand = ref('')
const visibleLines = ref(0)
const showCursor = ref(true)
const animationDone = ref(false)

let timers: ReturnType<typeof setTimeout>[] = []

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

function animate() {
  clearTimers()
  typedCommand.value = ''
  visibleLines.value = 0
  animationDone.value = false
  showCursor.value = true

  const cmd = props.transcript.command
  const charDelay = 30
  const lineDelay = props.transcript.lineDelay ?? 220

  // Type command char by char
  for (let i = 0; i < cmd.length; i++) {
    const t = setTimeout(() => { typedCommand.value = cmd.slice(0, i + 1) }, i * charDelay)
    timers.push(t)
  }

  // After command typed, show lines one by one
  const afterCommand = cmd.length * charDelay + 300
  for (let i = 0; i < props.transcript.lines.length; i++) {
    const t = setTimeout(() => {
      visibleLines.value = i + 1
    }, afterCommand + i * lineDelay)
    timers.push(t)
  }

  // Complete
  const totalTime = afterCommand + props.transcript.lines.length * lineDelay + (props.transcript.completionDelay ?? 800)
  const t = setTimeout(() => {
    animationDone.value = true
    showCursor.value = false
    emit('complete')
  }, totalTime)
  timers.push(t)
}

onMounted(animate)
onUnmounted(clearTimers)
</script>

<template>
  <div class="terminal-copy">
    <div class="terminal-prompt">
      <span class="terminal-tone-muted">$ </span>
      <span class="terminal-tone-base">{{ typedCommand }}</span>
      <span v-if="showCursor && visibleLines === 0" class="terminal-cursor" />
    </div>
    <div v-if="visibleLines > 0" class="mt-3">
      <div
        v-for="(line, idx) in transcript.lines.slice(0, visibleLines)"
        :key="idx"
        class="terminal-line"
      >
        <template v-for="(seg, sIdx) in line.segments" :key="sIdx">
          <span
            :class="[
              `terminal-tone-${seg.tone || line.tone || 'base'}`,
              seg.bold ? 'font-bold' : '',
            ]"
          >{{ seg.text }}</span>
        </template>
      </div>
    </div>
  </div>
</template>
