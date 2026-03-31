<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { onBeforeUnmount, ref } from 'vue'

const commandCards = [
  { id: 'unix', label: 'macOS / Linux', command: 'curl -fsSL https://vite.plus | bash' },
  { id: 'windows', label: 'Windows (PowerShell)', command: 'irm https://vite.plus/ps1 | iex' },
]

const copiedId = ref<string | null>(null)
let copiedTimer: ReturnType<typeof setTimeout> | null = null

const copyCommand = async (id: string, command: string) => {
  try {
    await navigator.clipboard.writeText(command)
    copiedId.value = id
    if (copiedTimer) clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => { copiedId.value = null }, 1600)
  } catch {}
}

onBeforeUnmount(() => { if (copiedTimer) clearTimeout(copiedTimer) })
</script>

<template>
  <section class="wrapper border-t grid lg:grid-cols-[0.9fr_1.1fr] divide-y lg:divide-y-0 lg:divide-x divide-[var(--color-stroke)]">
    <div class="px-5 py-6 sm:p-10 flex flex-col gap-4 justify-center">
      <span class="text-grey text-xs font-mono uppercase tracking-wide">快速开始</span>
      <h4>全局安装 vp</h4>
      <p class="max-w-[28rem] text-pretty">
        安装 Vite+ 一次，打开新终端窗口，然后运行 <code>vp help</code>。
      </p>
      <p class="text-sm text-grey">
        CI 环境请使用
        <a
          class="text-[var(--color-brand)] underline decoration-[var(--color-stroke)] underline-offset-4"
          href="https://github.com/voidzero-dev/setup-vp"
          target="_blank"
          rel="noopener noreferrer"
        >setup-vp</a>。
      </p>
    </div>
    <div class="px-5 py-6 sm:p-10 grid gap-4">
      <div
        v-for="card in commandCards"
        :key="card.id"
        class="rounded-xl bg-[#111] text-white p-5 outline outline-white/10 transition-colors hover:bg-[#1a1a1a]"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="min-w-0 flex-1">
            <div class="text-[#a1a1aa] text-xs font-mono uppercase tracking-wide">{{ card.label }}</div>
            <div class="mt-3 block overflow-x-auto whitespace-nowrap rounded-md bg-transparent p-0 font-mono text-white outline-none">
              {{ card.command }}
            </div>
          </div>
          <button
            type="button"
            class="shrink-0 inline-flex items-center gap-2 rounded-md border border-white/12 px-3 py-2 text-sm text-[#a1a1aa] transition-colors hover:text-white hover:border-white/25 cursor-pointer"
            @click="copyCommand(card.id, card.command)"
          >
            <Icon :icon="copiedId === card.id ? 'lucide:check' : 'lucide:copy'" class="size-4" aria-hidden="true" />
            <span>{{ copiedId === card.id ? '已复制' : '复制' }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
