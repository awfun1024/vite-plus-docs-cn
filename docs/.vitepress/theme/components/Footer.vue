<script setup lang="ts">
import { Icon } from '@iconify/vue'
import viteByVoidzero from '@local-assets/vite-by-voidzero.png'
</script>

<template>
  <footer class="bg-[var(--color-space)]" data-theme="dark">
    <!-- Sponsors / Open Source -->
    <section class="wrapper border-t border-[#27272a] py-16 px-5 sm:px-10 flex flex-col items-center gap-6 text-center">
      <h3 class="text-white">免费且开源</h3>
      <p class="max-w-md text-white/60 text-pretty">
        Vite+ 免费且开源，由全职团队和热情的开源贡献者提供支持。
      </p>
      <div class="flex items-center gap-4 mt-2">
        <a
          href="https://github.com/voidzero-dev/vite-plus/blob/main/CONTRIBUTING.md"
          target="_blank"
          rel="noopener noreferrer"
          class="button"
          style="background: transparent; color: white; border-color: rgba(255,255,255,0.2);"
        >
          参与贡献
        </a>
      </div>
      <div class="mt-6">
        <a href="https://voidzero.dev/" target="_blank" rel="noopener noreferrer">
          <img :src="viteByVoidzero" alt="Brought to you by VoidZero" class="h-10 opacity-60 hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </section>

    <!-- CTA -->
    <section class="wrapper">
      <div
        class="bg-cover py-16 md:py-30 px-5 md:px-0 overflow-clip flex flex-col items-center justify-center gap-8 md:gap-12"
        style="background-image: url('/cta-background.jpg'); background-color: #111;"
      >
        <h2 class="text-white w-full md:w-2xl text-center text-balance">
          用 Vite+ 让你的团队生产力更上一层楼
        </h2>
        <div class="flex items-center gap-5">
          <a href="/guide/" class="button button--white">快速开始</a>
        </div>
      </div>

      <!-- Footer links -->
      <div class="px-5 md:px-24 pt-10 md:pt-16 pb-16 md:pb-30 flex flex-col md:flex-row gap-10 md:gap-0 md:justify-between">
        <div>
          <p class="text-[#a1a1aa] text-xs font-mono uppercase tracking-wide mb-8">公司</p>
          <ul class="flex flex-col gap-3">
            <li><a href="https://voidzero.dev/" target="_blank" rel="noopener noreferrer" class="text-white text-base">VoidZero</a></li>
            <li><a href="https://vite.dev/" target="_blank" rel="noopener noreferrer" class="text-white text-base">Vite</a></li>
            <li><a href="https://vitest.dev/" target="_blank" rel="noopener noreferrer" class="text-white text-base">Vitest</a></li>
            <li><a href="https://rolldown.rs/" target="_blank" rel="noopener noreferrer" class="text-white text-base">Rolldown</a></li>
            <li><a href="https://oxc.rs/" target="_blank" rel="noopener noreferrer" class="text-white text-base">Oxc</a></li>
          </ul>
        </div>
        <div>
          <p class="text-[#a1a1aa] text-xs font-mono uppercase tracking-wide mb-8">社交</p>
          <ul class="flex flex-col gap-3">
            <li>
              <a href="https://github.com/voidzero-dev" target="_blank" rel="noopener noreferrer" class="text-white text-base flex gap-3 items-center">
                <Icon icon="simple-icons:github" class="size-[18px]" />GitHub
              </a>
            </li>
            <li>
              <a href="https://x.com/voidzerodev" target="_blank" rel="noopener noreferrer" class="text-white text-base flex gap-3 items-center">
                <Icon icon="simple-icons:x" class="size-[18px]" />X.com
              </a>
            </li>
            <li>
              <a href="https://discord.gg/cC6TEVFKSx" target="_blank" rel="noopener noreferrer" class="text-white text-base flex gap-3 items-center">
                <Icon icon="simple-icons:discord" class="size-[18px]" />Discord
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/voidzero.dev" target="_blank" rel="noopener noreferrer" class="text-white text-base flex gap-3 items-center">
                <Icon icon="simple-icons:bluesky" class="size-[18px]" />Bluesky
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Copyright -->
    <section class="wrapper border-t border-[#27272a] py-5 px-5 md:px-24">
      <p class="text-sm text-[#a1a1aa]">
        &copy; {{ new Date().getFullYear() }} VoidZero Inc.
        <span class="hidden sm:inline">All Rights Reserved.</span>
      </p>
    </section>
  </footer>
</template>
