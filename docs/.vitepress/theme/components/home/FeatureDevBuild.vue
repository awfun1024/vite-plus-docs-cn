<script setup lang="ts">
import viteLogo from '@local-assets/icons/vite-light.svg'
import rolldownLogo from '@local-assets/icons/rolldown-light.svg'
</script>

<template>
  <section id="feature-dev-build" class="wrapper border-t border-[#27272a]">
    <div class="feature-grid">
      <div class="p-5 sm:p-10 flex flex-col gap-4">
        <span class="feature-label">VITE+ DEV & BUILD</span>
        <h4 class="text-white">极速构建</h4>
        <p class="text-white/60 max-w-sm text-pretty">
          以闪电般的速度启动开发服务器并创建生产构建。保持专注，保持 CI 快速。
        </p>
        <ul class="check-list mt-2">
          <li class="text-white/80">始终即时的热模块替换（HMR）</li>
          <li class="text-white/80">比 webpack 快 40 倍的生产构建</li>
          <li class="text-white/80">可选的全打包开发模式，适用于大型应用</li>
          <li class="text-white/80">庞大的插件生态系统</li>
        </ul>
        <div class="powered-by mt-4">
          <span>Powered by</span>
          <img :src="viteLogo" alt="Vite" class="h-5" />
          <span>&</span>
          <img :src="rolldownLogo" alt="Rolldown" class="h-5" />
        </div>
      </div>
      <div class="p-5 sm:p-10 flex items-center">
        <div class="feature-terminal w-full">
          <div><span class="terminal-tone-muted">$ </span><span class="terminal-tone-base">vp build</span></div>
          <div class="mt-2"><span class="terminal-tone-brand">VITE+ </span><span class="terminal-tone-muted">building for production</span></div>
          <div><span class="terminal-tone-success">✓ </span><span class="terminal-tone-base">Transformed 128 modules</span></div>
          <div class="mt-2"><span class="terminal-tone-muted">dist/index.html        </span><span class="terminal-tone-accent">0.42 kB</span></div>
          <div><span class="terminal-tone-muted">dist/assets/index.css  </span><span class="terminal-tone-accent">5.1 kB</span></div>
          <div><span class="terminal-tone-muted">dist/assets/index.js   </span><span class="terminal-tone-accent">46.2 kB</span></div>
          <div class="mt-2"><span class="terminal-tone-success">✓ </span><span class="terminal-tone-muted">Built in </span><span class="terminal-tone-base">421ms</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
