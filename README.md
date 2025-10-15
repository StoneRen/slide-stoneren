# Slidev 多项目管理系统

基于 Vue 3 + Vite + Slidev 的多项目演示文稿管理系统。

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

这将启动：
- Vue 开发服务器（端口 3000）- 项目索引页面
- 各个 Slidev 项目（端口 3100+）

访问 http://localhost:3000 查看项目列表。

### 构建生产版本

```bash
pnpm build
```

构建产物将输出到 `dist/` 目录。

### 预览构建结果

```bash
pnpm preview
```

## 📁 项目结构

```
├── src/                    # Vue 应用源码
│   ├── main.js            # 入口文件
│   ├── App.vue            # 根组件
│   ├── router/            # 路由配置
│   ├── views/             # 页面组件
│   ├── api/               # API 工具
│   └── projects.json      # 项目配置（自动生成）
├── projects/              # Slidev 项目目录
│   ├── mao/              # 示例项目 1
│   │   ├── slides.md     # Slidev 演示文稿
│   │   ├── meta.json     # 项目元数据
│   │   └── vite.config.js
│   └── niu/              # 示例项目 2
├── scripts/               # 构建脚本
│   ├── build.js          # 生产构建
│   ├── dev.js            # 开发服务器
│   └── scan-projects.js  # 项目扫描工具
├── index.html            # HTML 入口
├── vite.config.js        # Vite 配置
└── package.json
```

## 📝 添加新项目

1. 在 `projects/` 目录下创建新文件夹，例如 `projects/my-project/`

2. 创建 `slides.md` 文件（Slidev 演示文稿）

3. （可选）创建 `meta.json` 文件定义项目元数据：

```json
{
  "title": "项目标题",
  "description": "项目描述",
  "author": "作者名",
  "tags": ["标签1", "标签2"],
  "createdAt": "2024-01-01"
}
```

4. （可选）创建 `vite.config.js` 配置 base 路径：

```javascript
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/my-project/'
})
```

5. 重启开发服务器，新项目将自动出现在列表中

## 🎨 特性

- ✅ 自动扫描 `projects/` 目录下的所有项目
- ✅ 动态生成 Vue 路由
- ✅ 支持项目元数据（标题、描述、标签等）
- ✅ 响应式设计，支持移动端
- ✅ 开发模式热更新
- ✅ 一键构建所有项目

## 🛠️ 技术栈

- Vue 3 - 渐进式 JavaScript 框架
- Vue Router - 官方路由管理器
- Vite - 下一代前端构建工具
- Slidev - 为开发者打造的演示文稿工具

## 📄 License

MIT
