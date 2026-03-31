<template>
  <div class="wrapper flex flex-col justify-start items-center gap-6 pt-14 pb-6">
    <div class="w-full sm:w-2xl flex flex-col justify-start items-center gap-10 px-5 sm:px-0">
      <div class="flex flex-col justify-start items-center gap-4">
        <img src="/icon.svg" alt="Vite+ Logo" class="w-9" />
        <h1 class="text-center text-primary text-balance shine-text">
          <span class="inline-block">The Unified</span>
          <span class="inline-block">Toolchain for the Web</span>
        </h1>
        <p class="self-stretch text-center text-balance text-nickel">
          用一个工具管理你的运行时、包管理器和前端工具链。
        </p>
        <p class="text-sm text-grey">基于 MIT 协议，免费且开源。</p>
      </div>
      <div class="flex items-center gap-5">
        <a href="/guide/" class="button button--primary">快速开始</a>
        <a
          href="https://voidzero.dev/posts/announcing-vite-plus-alpha"
          target="_blank"
          rel="noopener noreferrer"
          class="button"
        >
          阅读公告
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shine-text {
  background: linear-gradient(
    110deg,
    var(--color-primary) 0%,
    var(--color-primary) 40%,
    #6254fe 48%,
    #6254fe 50%,
    #6254fe 52%,
    var(--color-primary) 60%,
    var(--color-primary) 100%
  );
  background-size: 400% 100%;
  background-position: 100% 0;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shine 5s ease-in-out 0s 1 forwards;
}

@keyframes shine {
  to { background-position: 35% 0; }
}
</style>
