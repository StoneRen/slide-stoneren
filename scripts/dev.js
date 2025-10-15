import express from 'express'
import { createServer as createViteServer } from 'vite'
import { spawn } from 'child_process'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = 3000
const SLIDEV_BASE_PORT = 3100

// 获取所有项目
function getProjects() {
  const projectsDir = path.join(__dirname, '../projects')
  if (!fs.existsSync(projectsDir)) {
    fs.mkdirSync(projectsDir, { recursive: true })
  }
  
  return fs.readdirSync(projectsDir).filter(file => {
    const fullPath = path.join(projectsDir, file)
    return fs.statSync(fullPath).isDirectory()
  })
}

// 启动主索引服务器
async function startIndexServer() {
  const app = express()
  
  // 创建 Vite 服务器用于 HMR
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom'
  })
  
  app.use(vite.middlewares)
  
  // 提供项目列表 API
  app.get('/api/projects', (req, res) => {
    const projects = getProjects()
    res.json({
      projects: projects.map((name, index) => ({
        name,
        path: `/projects/${name}`,
        port: SLIDEV_BASE_PORT + index,
        url: `http://localhost:${SLIDEV_BASE_PORT + index}`
      }))
    })
  })
  
  // 提供索引页面
  app.get('/', (req, res) => {
    res.type('html').send(`
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Slidev 项目索引</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 2rem;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      color: white;
      text-align: center;
      margin-bottom: 3rem;
      font-size: 2.5rem;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
    }
    .project-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      transition: transform 0.3s, box-shadow 0.3s;
      cursor: pointer;
    }
    .project-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0,0,0,0.3);
    }
    .project-name {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
      margin-bottom: 1rem;
    }
    .project-link {
      display: inline-block;
      padding: 0.75rem 1.5rem;
      background: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 6px;
      transition: background 0.3s;
    }
    .project-link:hover {
      background: #5568d3;
    }
    .loading {
      text-align: center;
      color: white;
      font-size: 1.2rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📊 Slidev 项目集合</h1>
    <div id="projects" class="loading">加载中...</div>
  </div>
  
  <script>
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        const container = document.getElementById('projects')
        if (data.projects.length === 0) {
          container.innerHTML = '<p class="loading">暂无项目，请在 projects/ 目录下创建项目文件夹</p>'
          return
        }
        
        container.className = 'projects-grid'
        container.innerHTML = data.projects.map(project => \`
          <div class="project-card">
            <div class="project-name">\${project.name}</div>
            <a href="\${project.url}" target="_blank" class="project-link">
              查看演示 →
            </a>
          </div>
        \`).join('')
      })
  </script>
</body>
</html>
    `)
  })
  
  app.listen(PORT, () => {
    console.log(`\n🎨 索引页面: http://localhost:${PORT}`)
  })
}

// 启动各个 Slidev 项目
function startSlidevProjects() {
  const projects = getProjects()
  
  projects.forEach((project, index) => {
    const port = SLIDEV_BASE_PORT + index
    const projectPath = path.join(__dirname, '../projects', project)
    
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
    
    console.log(`\n📽️  启动项目: ${project}`)
    console.log(`   URL: http://localhost:${port}`)
    
    slidev.on('error', (err) => {
      console.error(`项目 ${project} 启动失败:`, err)
    })
  })
}

// 主函数
async function main() {
  console.log('🚀 启动 Slidev 多项目开发环境...\n')
  
  await startIndexServer()
  startSlidevProjects()
  
  console.log('\n✨ 所有服务已启动！')
  console.log(`\n👉 访问 http://localhost:${PORT} 查看项目索引\n`)
}

main().catch(console.error)