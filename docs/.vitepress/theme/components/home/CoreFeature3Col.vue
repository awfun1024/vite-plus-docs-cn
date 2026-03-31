<script setup lang="ts">
import nodeIcon from '@local-assets/icons/node.png'
import reactIcon from '@local-assets/icons/react.png'
import svelteIcon from '@local-assets/icons/svelte.png'
import solidIcon from '@local-assets/icons/solid.png'
import vueIcon from '@local-assets/icons/vue.png'
</script>

<template>
  <section class="wrapper border-t grid grid-rows-3 lg:grid-rows-1 lg:grid-cols-3 lg:h-80 divide-y lg:divide-y-0 lg:divide-x divide-[var(--color-stroke)]">
    <div class="p-5 lg:p-10 flex flex-col justify-between">
      <div class="flex flex-col gap-3 h-30 lg:h-auto">
        <h5>管理你的运行时和包管理器</h5>
        <p>自动使用 <code>node</code>，为每个项目选择正确的包管理器。</p>
      </div>
      <div class="flex items-center gap-4 flex-wrap">
        <div class="stacked-blocks flex">
          <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" :src="nodeIcon" alt="node" />
          </a>
        </div>
        <div class="flex flex-wrap gap-2">
          <code>pnpm</code><code>npm</code><code>yarn</code>
        </div>
      </div>
    </div>
    <div class="p-5 lg:p-10 flex flex-col justify-between">
      <div class="flex flex-col gap-3 h-30 lg:h-auto">
        <h5>简化日常开发</h5>
        <p>一个配置文件，整个技术栈使用一致的命令流。</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <code>vp env</code><code>vp install</code><code>vp dev</code>
        <code>vp check</code><code>vp build</code><code>vp run</code>
      </div>
    </div>
    <div class="p-5 lg:p-10 flex flex-col justify-between">
      <div class="flex flex-col gap-3 h-30 lg:h-auto">
        <h5>驱动你喜爱的框架</h5>
        <p>支持每个基于 Vite 构建的框架。</p>
      </div>
      <div class="flex gap-3 items-center">
        <ul class="stacked-blocks">
          <li><a href="https://react.dev" target="_blank"><img loading="lazy" :src="reactIcon" alt="react" /></a></li>
          <li><a href="https://vuejs.org" target="_blank"><img loading="lazy" :src="vueIcon" alt="vue" /></a></li>
          <li><a href="https://svelte.dev" target="_blank"><img loading="lazy" :src="svelteIcon" alt="svelte" /></a></li>
          <li><a href="https://solidjs.com" target="_blank"><img loading="lazy" :src="solidIcon" alt="solid" /></a></li>
        </ul>
        <p class="text-base" style="color: var(--color-brand)">+ 20 more</p>
      </div>
    </div>
  </section>
</template>
