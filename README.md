# 短视频运营手册

程序员短视频自媒体 IP 从 0 到 1 完整规划手册，基于 VitePress 构建的在线文档站。

## 文档结构

| 编号 | 文档 | 说明 |
|------|------|------|
| 01 | IP定位与策略脑暴 | 21个创意方向，Top 3推荐定位 |
| 02 | 选题与账号方案 | 10个选题 + 账号命名/简介 |
| 03 | 自媒体运营指南 | 算法/冷启动/运营全流程 |
| 04 | 运营蓝图 | 工具/时间/SOP/数据/变现 |
| 05 | 30天AI生活实验 | 30天逐日内容规划 |
| 06 | AI短视频内容规划 | 5大AI视觉系列 |
| 07 | 发布排期表 | 7周21条视频排期 |
| 08 | 第一条视频脚本 | Day1逐秒分镜 |
| 09 | AI提示词合集 | ChatGPT/DeepSeek Prompt |

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 部署

构建产物在 `docs/.vitepress/dist/` 目录，可部署到：

- **GitHub Pages**：推送代码后在 Actions 中自动构建部署
- **Vercel**：导入仓库后自动识别 VitePress 项目
- **Netlify**：设置 Build command 为 `npm run build`，Publish directory 为 `docs/.vitepress/dist`
- **Cloudflare Pages**：同上配置

## 技术栈

- [VitePress](https://vitepress.dev/) — 静态文档站生成器
- Vue 3 + Vite — 底层框架
