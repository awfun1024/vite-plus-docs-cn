<script setup lang="ts">
import rolldownLogo from '@local-assets/icons/rolldown-light.svg'
</script>

<template>
  <section id="feature-pack" class="wrapper border-t border-[#27272a]">
    <div class="feature-grid">
      <div class="p-5 sm:p-10 flex flex-col gap-4">
        <span class="feature-label">VITE+ PACK</span>
        <h4 class="text-white">内置最佳实践的库打包</h4>
        <p class="text-white/60 max-w-sm text-pretty">
          使用单个 vp pack 命令为 npm 打包 TS 和 JS 库，或构建独立应用二进制文件。
        </p>
        <ul class="check-list mt-2">
          <li class="text-white/80">DTS 生成与打包</li>
          <li class="text-white/80">自动包导出生成</li>
          <li class="text-white/80">独立应用二进制和仅转换的非打包模式</li>
        </ul>
        <div class="powered-by mt-4">
          <span>Powered by</span>
          <img :src="rolldownLogo" alt="Rolldown" class="h-5" />
          <span>/</span>
          <a href="https://tsdown.dev/" target="_blank" rel="noopener noreferrer" class="text-white/60 hover:text-white">tsdown</a>
        </div>
      </div>
      <div class="p-5 sm:p-10 flex items-center">
        <div class="feature-terminal w-full">
          <div><span class="terminal-tone-muted">$ </span><span class="terminal-tone-base">vp pack</span></div>
          <div class="mt-2"><span class="terminal-tone-muted">CLI </span><span class="terminal-tone-base">Building entry: src/index.ts</span></div>
          <div><span class="terminal-tone-muted">CLI </span><span class="terminal-tone-base">Using config: tsdown.config.ts</span></div>
          <div><span class="terminal-tone-muted">CLI </span><span class="terminal-tone-accent">tsdown 0.14.1</span><span class="terminal-tone-muted"> powered by Rolldown</span></div>
          <div class="mt-2"><span class="terminal-tone-brand">ESM </span><span class="terminal-tone-base">dist/index.js</span><span class="terminal-tone-muted">     4.8 kB</span></div>
          <div><span class="terminal-tone-accent">DTS </span><span class="terminal-tone-base">dist/index.d.ts</span><span class="terminal-tone-muted">   1.2 kB</span></div>
          <div class="mt-2"><span class="terminal-tone-success">✓ </span><span class="terminal-tone-muted">Pack completed in </span><span class="terminal-tone-base">128ms</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
