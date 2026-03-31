<script setup lang="ts">
import { computed, ref } from 'vue'
import { featureRunTranscripts } from '../../data/feature-run-transcripts'
import TerminalTranscript from './TerminalTranscript.vue'

const activeTab = ref(featureRunTranscripts[0].id)
const activeTranscript = computed(
  () => featureRunTranscripts.find((t) => t.id === activeTab.value) ?? featureRunTranscripts[0],
)
</script>

<template>
  <section id="feature-run" class="wrapper border-t border-[#27272a]">
    <div class="feature-grid">
      <div class="p-5 sm:p-10 flex flex-col gap-4">
        <span class="feature-label">VITE+ RUN</span>
        <h4 class="text-white">面向 monorepo 和脚本的 Vite Task</h4>
        <p class="text-white/60 max-w-sm text-pretty">
          运行内置命令和 package.json 脚本，支持自动缓存和依赖感知执行。
        </p>
        <ul class="check-list mt-2">
          <li class="text-white/80">可缓存任务的自动输入跟踪</li>
          <li class="text-white/80">跨工作区包的依赖感知执行</li>
          <li class="text-white/80">通过 vp run 执行熟悉的脚本</li>
        </ul>
      </div>
      <div class="p-5 sm:p-10 flex flex-col gap-4">
        <div class="flex gap-1 mb-2">
          <button
            v-for="t in featureRunTranscripts"
            :key="t.id"
            :class="[
              'px-3 py-1.5 text-xs rounded transition-colors',
              activeTab === t.id ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white/80',
            ]"
            @click="activeTab = t.id"
          >
            {{ t.label }}
          </button>
        </div>
        <div class="feature-terminal">
          <TerminalTranscript :key="activeTranscript.id" :transcript="activeTranscript" @complete="() => {}" />
        </div>
      </div>
    </div>
  </section>
</template>
