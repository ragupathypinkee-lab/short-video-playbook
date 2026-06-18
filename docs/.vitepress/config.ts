import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '短视频运营手册',
  description: '程序员短视频自媒体 IP 从 0 到 1 完整规划手册',
  lang: 'zh-CN',
  base: '/short-video-playbook/',

  head: [
    ['meta', { name: 'theme-color', content: '#6366f1' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:title', content: '短视频运营手册' }],
    ['meta', { name: 'og:description', content: '程序员短视频自媒体 IP 从 0 到 1 完整规划手册' }],
  ],

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      {
        text: '策略篇',
        items: [
          { text: 'IP 定位脑暴', link: '/IP定位与策略脑暴' },
          { text: '选题与账号方案', link: '/选题与账号方案' },
        ],
      },
      {
        text: '方法论',
        items: [
          { text: '运营指南', link: '/自媒体运营指南' },
          { text: '运营蓝图', link: '/运营蓝图' },
        ],
      },
      {
        text: '内容规划',
        items: [
          { text: '30天AI生活实验', link: '/30天AI生活实验-完整规划' },
          { text: 'AI短视频系列', link: '/AI短视频内容规划' },
        ],
      },
      {
        text: '执行工具',
        items: [
          { text: '发布排期表', link: '/发布排期表' },
          { text: 'Day1 脚本', link: '/第一条视频脚本-Day1' },
          { text: 'Prompt 合集', link: '/AI提示词合集' },
        ],
      },
    ],

    sidebar: [
      {
        text: '一、战略定位',
        collapsed: false,
        items: [
          { text: '01 IP 定位与策略脑暴', link: '/IP定位与策略脑暴' },
          { text: '02 选题与账号方案', link: '/选题与账号方案' },
        ],
      },
      {
        text: '二、运营方法论',
        collapsed: false,
        items: [
          { text: '03 自媒体运营指南', link: '/自媒体运营指南' },
          { text: '04 运营蓝图', link: '/运营蓝图' },
        ],
      },
      {
        text: '三、内容系列规划',
        collapsed: false,
        items: [
          { text: '05 30天AI生活实验', link: '/30天AI生活实验-完整规划' },
          { text: '06 AI短视频内容规划', link: '/AI短视频内容规划' },
        ],
      },
      {
        text: '四、执行落地',
        collapsed: false,
        items: [
          { text: '07 发布排期表', link: '/发布排期表' },
          { text: '08 第一条视频脚本', link: '/第一条视频脚本-Day1' },
          { text: '09 AI提示词合集', link: '/AI提示词合集' },
        ],
      },
    ],

    socialLinks: [],

    footer: {
      message: '程序员短视频自媒体 IP 规划手册',
      copyright: 'Created with VitePress',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    outline: {
      label: '页面导航',
      level: 'deep',
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    lastUpdated: {
      text: '最后更新于',
    },
  },
})
