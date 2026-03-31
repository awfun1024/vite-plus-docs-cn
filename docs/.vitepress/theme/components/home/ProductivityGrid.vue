<script setup lang="ts">
import tileVite from '@local-assets/tiles/vite.png'
import tileVitest from '@local-assets/tiles/vitest.png'
import tileOxc from '@local-assets/tiles/oxc.png'
import productivitySecurityImage from '@local-assets/productivity-security.png'
</script>

<template>
  <section class="wrapper border-t grid lg:grid-cols-2 divide-x divide-y divide-[var(--color-stroke)]">
    <!-- Trusted stack -->
    <div class="p-5 sm:p-10 flex flex-col gap-3">
      <h5 class="text-balance sm:text-pretty">值得信赖的标准化技术栈</h5>
      <p class="sm:max-w-[28rem] text-pretty mb-12 sm:mb-16">
        Vite+ 建立在已确立的开源行业标准之上，由这些项目背后的同一批专家维护。
      </p>
      <div class="flex flex-col gap-6 sm:pr-10 -mx-5 sm:mx-0 divide-y sm:divide-y-0 divide-[var(--color-stroke)]">
        <div v-for="(item, i) in [
          { img: tileVite, alt: 'Vite', downloads: '69m+', stars: '78.7k' },
          { img: tileVitest, alt: 'Vitest', downloads: '35m+', stars: '16.1k' },
          { img: tileOxc, alt: 'Oxc', downloads: '5m+', stars: '19.8k' },
        ]" :key="i" class="flex flex-col gap-6 pt-6 pb-6 sm:pb-0 px-5 sm:px-0 sm:pt-0 first:pt-0">
          <div class="flex flex-row sm:items-center gap-6">
            <img loading="lazy" :src="item.img" :alt="item.alt" class="w-24 flex-shrink-0" />
            <div class="relative flex flex-col flex-1 sm:pl-6 sm:before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-full before:w-px before:bg-[var(--color-stroke)]">
              <p class="font-medium text-base sm:text-xl" style="color: var(--color-brand)">{{ item.downloads }}</p>
              <p class="leading-tight text-base">Weekly npm downloads</p>
            </div>
            <div class="relative flex flex-col flex-shrink-0 pl-6 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-full before:w-px before:bg-[var(--color-stroke)]">
              <p class="font-medium text-base sm:text-xl" style="color: var(--color-brand)">{{ item.stars }}</p>
              <p class="leading-tight text-base">GitHub stars</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Stay fast -->
    <div class="p-5 sm:p-10 flex flex-col gap-3 border-r-0">
      <h5>大规模保持高速</h5>
      <p class="max-w-[26rem] text-pretty">
        凭借用 Rust 编写的底层组件，Vite+ 提供企业级性能：比 webpack 快
        <span style="color: var(--color-brand)">40 倍的构建速度</span>，比 ESLint 快
        <span style="color: var(--color-brand)">约 50 到 100 倍的代码检查速度</span>，比 Prettier 快
        <span style="color: var(--color-brand)">30 倍的格式化速度</span>。
      </p>
      <ClientOnly>
        <RiveAnimation
          src="/assets/animations/stay-fast-at-scale.riv"
          :width="561"
          :height="273"
          canvas-class="w-full mt-10"
        />
      </ClientOnly>
    </div>
    <!-- Focus on shipping -->
    <div class="p-5 sm:p-10 flex flex-col gap-3">
      <h5>专注交付，而非工具</h5>
      <ul class="list-disc pl-3 flex flex-col gap-2 marker:text-[var(--color-ruby)] mt-1">
        <li class="leading-tight">不再浪费时间在工具链维护上</li>
        <li class="leading-tight">提升跨团队开发者流动性</li>
        <li class="leading-tight">为人类和 AI 辅助工作流标准化最佳实践</li>
      </ul>
      <ClientOnly>
        <RiveAnimation
          src="/assets/animations/focus-on-shipping.riv"
          :width="514"
          :height="246"
          canvas-class="w-full mt-10"
        />
      </ClientOnly>
    </div>
    <!-- Supply chain security -->
    <div class="p-5 sm:p-10 flex flex-col gap-3">
      <h5>供应链安全</h5>
      <p class="max-w-[20rem] text-pretty">
        Vite+ 的开发遵循严格的安全实践，我们审查统一工具链中的所有依赖。
      </p>
      <img loading="lazy" class="w-full" :src="productivitySecurityImage" alt="Vite+ supply chain security" />
    </div>
  </section>
</template>

<script lang="ts">
import RiveAnimation from '../shared/RiveAnimation.vue'
export default { components: { RiveAnimation } }
</script>
