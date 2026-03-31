<script setup lang="ts">
import metaFrameworksImage from '@local-assets/meta-frameworks.png'
import vercelLogo from '@local-assets/platforms/vercel.svg'
import netlifyLogo from '@local-assets/platforms/netlify.svg'
import cloudflareLogo from '@local-assets/platforms/cloudflare.svg'
import renderLogo from '@local-assets/platforms/render.svg'
</script>

<template>
  <section class="wrapper border-t grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-stroke)]">
    <div class="bg-[rgba(250,250,249,0.5)] p-5 sm:p-10 flex flex-col gap-3 justify-between">
      <div class="flex flex-col gap-3">
        <h6>Meta 框架</h6>
        <p class="max-w-[18rem] text-balance">
          你可以使用作为 Vite 插件发布的 Meta 框架配合 Vite+ 使用
        </p>
      </div>
      <img loading="lazy" :src="metaFrameworksImage" alt="Meta frameworks" class="w-full mt-11" />
    </div>
    <div class="flex flex-col justify-between h-full">
      <div class="flex flex-col divide-y divide-[var(--color-stroke)] shrink-0">
        <div class="p-5 sm:p-10 flex flex-col gap-3">
          <h6>平台无关</h6>
          <p class="max-w-[18rem] text-balance">
            在 Vercel、Netlify、Cloudflare 等平台上享受一等公民级的支持
          </p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x divide-[var(--color-stroke)] w-full flex-grow h-30 sm:h-[4.5rem]">
          <div class="flex items-center justify-center">
            <img loading="lazy" :src="vercelLogo" alt="Vercel" class="max-w-20 max-h-10 object-contain" />
          </div>
          <div class="flex items-center justify-center">
            <img loading="lazy" :src="netlifyLogo" alt="Netlify" class="max-w-20 max-h-10 object-contain" />
          </div>
          <div class="flex items-center justify-center">
            <img loading="lazy" :src="cloudflareLogo" alt="Cloudflare" class="max-w-20 max-h-10 object-contain" />
          </div>
          <div class="flex items-center justify-center">
            <img loading="lazy" :src="renderLogo" alt="Render" class="max-w-20 max-h-10 object-contain" />
          </div>
        </div>
      </div>
      <div class="bg-nitro bg-right-top px-10 pt-7 flex flex-col justify-end gap-5 shrink-0">
        <div class="flex flex-row items-center gap-5">
          <h6 class="text-white drop-shadow-sm/70">搭配 Nitro 部署到任何地方</h6>
        </div>
        <div class="h-20"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bg-nitro {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
}
</style>
