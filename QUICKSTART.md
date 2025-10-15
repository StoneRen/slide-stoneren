# 🚀 快速启动指南

## 第一步：安装依赖

```bash
pnpm install
```

这将安装所有必需的依赖包，包括：
- Vue 3 和 Vue Router
- Vite 和 Vue 插件
- Slidev 和相关主题

## 第二步：启动开发服务器

```bash
pnpm dev
```

启动后你会看到：
```
🚀 启动 Slidev 多项目开发环境...

🎨 Vue 开发服务器: http://localhost:3000

📽️  启动项目: mao
   URL: http://localhost:3100

📽️  启动项目: niu
   URL: http://localhost:3101

✨ 所有服务已启动！

👉 访问 http://localhost:3000 查看项目索引
```

## 第三步：访问应用

打开浏览器访问 http://localhost:3000

你将看到：
- 精美的项目卡片列表
- 每个项目的标题、描述、标签
- 点击卡片可以查看对应的 Slidev 演示

## 构建生产版本

```bash
pnpm build
```

构建完成后，所有文件将输出到 `dist/` 目录：
```
dist/
├── index.html          # Vue 应用入口
├── assets/             # Vue 应用资源
├── mao/               # mao 项目的 Slidev 构建产物
└── niu/               # niu 项目的 Slidev 构建产物
```

## 预览构建结果

```bash
pnpm preview
```

## 常见问题

### Q: 如何添加新项目？

在 `projects/` 目录下创建新文件夹，添加 `slides.md` 和 `meta.json`，重启开发服务器即可。

### Q: 端口被占用怎么办？

修改 `scripts/dev.js` 中的 `PORT` 和 `SLIDEV_BASE_PORT` 常量。

### Q: 如何自定义项目信息？

编辑项目目录下的 `meta.json` 文件，可以设置标题、描述、作者、标签等。

### Q: 开发模式下修改代码不生效？

- Vue 代码：支持热更新，保存即生效
- Slidev 内容：刷新对应的 Slidev 页面即可

## 下一步

- 查看 [README.md](./README.md) 了解完整文档
- 探索 `src/views/` 目录自定义页面样式
- 修改 `projects/*/meta.json` 完善项目信息
