import express from 'express'
import { createServer as createViteServer } from 'vite'
import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'
import { scanProjects } from './scan-projects.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = 3000
const SLIDEV_BASE_PORT = 3100

// 启动 Vue 开发服务器
async function startVueDevServer() {
  const app = express()
  
  // 创建 Vite 服务器
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
    root: path.join(__dirname, '..')
  })
  
  // 提供项目列表 API
  app.get('/api/projects', (req, res) => {
    const projects = scanProjects()
    res.json({
      projects: projects.map((project, index) => ({
        ...project,
        port: SLIDEV_BASE_PORT + index,
        url: `http://localhost:${SLIDEV_BASE_PORT + index}`
      }))
    })
  })
  
  // 使用 Vite 中间件
  app.use(vite.middlewares)
  
  app.listen(PORT, () => {
    console.log(`\n🎨 Vue 开发服务器: http://localhost:${PORT}`)
  })
}

// 启动各个 Slidev 项目
function startSlidevProjects() {
  const projects = scanProjects()
  
  projects.forEach((project, index) => {
    const port = SLIDEV_BASE_PORT + index
    const projectPath = path.join(__dirname, '../projects', project.name)
    
    const slidev = spawn('npx', [
      'slidev',
      'slides.md',
      '--port', port.toString(),
      '--open', 'false'
    ], {
      cwd: projectPath,
      stdio: 'inherit',
      shell: true
    })
    
    console.log(`\n📽️  启动项目: ${project.name}`)
    console.log(`   URL: http://localhost:${port}`)
    
    slidev.on('error', (err) => {
      console.error(`项目 ${project.name} 启动失败:`, err)
    })
  })
}

// 主函数
async function main() {
  console.log('🚀 启动 Slidev 多项目开发环境...\n')
  
  await startVueDevServer()
  startSlidevProjects()
  
  console.log('\n✨ 所有服务已启动！')
  console.log(`\n👉 访问 http://localhost:${PORT} 查看项目索引\n`)
}

main().catch(console.error)