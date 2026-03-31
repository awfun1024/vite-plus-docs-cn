<script setup lang="ts">
import vistestLogo from '@local-assets/icons/vitest-light.svg'
import testSvg from '@local-assets/terminal-features/test.svg'
</script>

<template>
  <section id="feature-test" class="wrapper border-t border-[#27272a]">
    <div class="feature-grid">
      <div class="p-5 sm:p-10 flex flex-col gap-4">
        <span class="feature-label">VITE+ TEST</span>
        <h4 class="text-white">让测试变简单</h4>
        <p class="text-white/60 max-w-sm text-pretty">
          功能丰富的测试运行器，自动复用应用中的解析和转换配置。
        </p>
        <ul class="check-list mt-2">
          <li class="text-white/80">Jest 兼容 API</li>
          <li class="text-white/80">默认测试隔离</li>
          <li class="text-white/80">浏览器模式：在真实浏览器中运行单元测试</li>
          <li class="text-white/80">覆盖率报告、快照测试、类型测试、视觉回归测试...</li>
        </ul>
        <div class="powered-by mt-4">
          <span>Powered by</span>
          <img :src="vistestLogo" alt="Vitest" class="h-5" />
        </div>
      </div>
      <div class="p-5 sm:p-10 flex items-center justify-center">
        <img :src="testSvg" alt="vp test terminal output" class="w-full max-w-md" />
      </div>
    </div>
  </section>
</template>
