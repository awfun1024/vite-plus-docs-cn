import { resolve } from 'node:path'
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Vite+',
  titleTemplate: ':title | Web 统一工具链',
  description: 'Web 统一工具链',
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#7474FB' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Vite+' }],
    ['meta', { property: 'og:title', content: 'Vite+ - Web 统一工具链' }],
    ['meta', { property: 'og:description', content: '用一个工具管理你的运行时、包管理器和前端工具链。' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@local-assets': resolve(__dirname, 'theme/../assets'),
        '@layouts': resolve(__dirname, 'theme/layouts'),
        '@components': resolve(__dirname, 'theme/components'),
        '@data': resolve(__dirname, 'theme/data'),
      },
    },
  },

  themeConfig: {
    logo: '/icon.svg',
    siteTitle: 'Vite+',

    nav: [
      { text: '指南', link: '/guide/', activeMatch: '^/guide/' },
      { text: '配置', link: '/config/', activeMatch: '^/config/' },
      {
        text: '资源',
        items: [
          { text: 'GitHub', link: 'https://github.com/voidzero-dev/vite-plus' },
          { text: 'Releases', link: 'https://github.com/voidzero-dev/vite-plus/releases' },
          { text: '公告', link: 'https://voidzero.dev/posts/announcing-vite-plus-alpha' },
          { text: '参与贡献', link: 'https://github.com/voidzero-dev/vite-plus/blob/main/CONTRIBUTING.md' },
        ],
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '介绍',
          items: [
            { text: '快速开始', link: '/guide/' },
            { text: '创建项目', link: '/guide/create' },
            { text: '迁移到 Vite+', link: '/guide/migrate' },
            { text: '安装依赖', link: '/guide/install' },
            { text: '环境管理', link: '/guide/env' },
            { text: '为什么选择 Vite+', link: '/guide/why' },
          ],
        },
        {
          text: '开发',
          items: [
            { text: 'Dev 开发服务器', link: '/guide/dev' },
            {
              text: 'Check 一键检查',
              link: '/guide/check',
              items: [
                { text: 'Lint 代码检查', link: '/guide/lint' },
                { text: 'Format 代码格式化', link: '/guide/fmt' },
              ],
            },
            { text: 'Test 测试', link: '/guide/test' },
          ],
        },
        {
          text: '执行',
          items: [
            { text: 'Run 任务运行', link: '/guide/run' },
            { text: '任务缓存', link: '/guide/cache' },
            { text: '运行二进制包', link: '/guide/vpx' },
          ],
        },
        {
          text: '构建',
          items: [
            { text: 'Build 构建', link: '/guide/build' },
            { text: 'Pack 打包', link: '/guide/pack' },
          ],
        },
        {
          text: '维护',
          items: [
            { text: '升级 Vite+', link: '/guide/upgrade' },
            { text: '移除 Vite+', link: '/guide/implode' },
          ],
        },
        {
          text: '工作流',
          items: [
            { text: 'IDE 集成', link: '/guide/ide-integration' },
            { text: 'CI 持续集成', link: '/guide/ci' },
            { text: '提交钩子', link: '/guide/commit-hooks' },
            { text: '疑难解答', link: '/guide/troubleshooting' },
          ],
        },
      ],
      '/config/': [
        {
          text: '配置',
          items: [
            { text: '配置 Vite+', link: '/config/' },
            { text: 'Run 配置', link: '/config/run' },
            { text: 'Format 配置', link: '/config/fmt' },
            { text: 'Lint 配置', link: '/config/lint' },
            { text: 'Test 配置', link: '/config/test' },
            { text: 'Build 配置', link: '/config/build' },
            { text: 'Pack 配置', link: '/config/pack' },
            { text: 'Staged 配置', link: '/config/staged' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/voidzero-dev/vite-plus' },
      { icon: 'x', link: 'https://x.com/voidzerodev' },
      { icon: 'discord', link: 'https://discord.gg/cC6TEVFKSx' },
    ],

    outline: { level: [2, 3], label: '本页目录' },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最后更新于' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
  },
})
