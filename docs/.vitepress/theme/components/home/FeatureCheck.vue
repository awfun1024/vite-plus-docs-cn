<script setup lang="ts">
import oxcLogo from '@local-assets/icons/oxc-light.svg'
</script>

<template>
  <section id="feature-check" class="wrapper border-t border-[#27272a]">
    <div class="feature-grid">
      <div class="p-5 sm:p-10 flex flex-col gap-4">
        <span class="feature-label">VITE+ CHECK</span>
        <h4 class="text-white">一次完成格式化、代码检查和类型检查</h4>
        <p class="text-white/60 max-w-sm text-pretty">
          使用由 Oxlint、Oxfmt 和 tsgo 驱动的一个命令，让每个仓库保持一致。
        </p>
        <ul class="check-list mt-2">
          <li class="text-white/80">Prettier 兼容的格式化</li>
          <li class="text-white/80">600+ ESLint 兼容规则</li>
          <li class="text-white/80">类型感知的代码检查和使用 tsgo 的快速类型检查</li>
          <li class="text-white/80">vp check --fix 尽可能自动修复</li>
        </ul>
        <div class="powered-by mt-4">
          <span>Powered by</span>
          <img :src="oxcLogo" alt="Oxc" class="h-5" />
        </div>
      </div>
      <div class="p-5 sm:p-10 flex items-center">
        <div class="feature-terminal w-full">
          <div><span class="terminal-tone-muted">$ </span><span class="terminal-tone-base">vp check</span></div>
          <div class="mt-2"><span class="terminal-tone-accent">pass: </span><span class="terminal-tone-base">All 42 files are correctly formatted</span><span class="terminal-tone-muted"> (88ms, 16 threads)</span></div>
          <div><span class="terminal-tone-accent">pass: </span><span class="terminal-tone-base">Found no warnings, lint errors, or type errors in 42 files</span><span class="terminal-tone-muted"> (184ms, 16 threads)</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
