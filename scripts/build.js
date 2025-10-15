import { spawn } from 'child_process'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// 获取所有项目
function getProjects() {
  const projectsDir = path.join(__dirname, '../projects')
  return fs.readdirSync(projectsDir).filter(file => {
    const fullPath = path.join(projectsDir, file)
    return fs.statSync(fullPath).isDirectory()
  })
}

// 构建单个项目
function buildProject(projectName) {
  return new Promise((resolve, reject) => {
    const projectPath = path.join(__dirname, '../projects', projectName)
    const outputPath = path.join(__dirname, '../dist', projectName)
    
    console.log(`\n📦 构建项目: ${projectName}`)
    
    const slidev = spawn('npx', [
      'slidev',
      'build',
      'slides.md',
      '--out', outputPath,
      '--base', `/${projectName}/`
    ], {
      cwd: projectPath,
      stdio: 'inherit',
      shell: true
    })
    
    slidev.on('close', (code) => {
      if (code === 0) {
        console.log(`✅ ${projectName} 构建完成`)
        resolve()
      } else {
        reject(new Error(`${projectName} 构建失败`))
      }
    })
    
    slidev.on('error', reject)
  })
}

// 生成索引页面
function generateIndexPage(projects) {
  const distDir = path.join(__dirname, '../dist')
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true })
  }
  
  const html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Slidev 项目集合</title>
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
  </style>
</head>
<body>
  <div class="container">
    <h1>📊 Slidev 项目集合</h1>
    <div class="projects-grid">
      ${projects.map(project => `
        <div class="project-card">
          <div class="project-name">${project}</div>
          <a href="./${project}/index.html" class="project-link">
            查看演示 →
          </a>
        </div>
      `).join('')}
    </div>
  </div>
</body>
</html>
  `
  
  fs.writeFileSync(path.join(distDir, 'index.html'), html)
  console.log('\n✅ 索引页面生成完成')
}

// 主函数
async function main() {
  console.log('🚀 开始构建所有项目...\n')
  
  const projects = getProjects()
  
  if (projects.length === 0) {
    console.log('⚠️  没有找到任何项目')
    return
  }
  
  console.log(`找到 ${projects.length} 个项目: ${projects.join(', ')}`)
  
  // 依次构建所有项目
  for (const project of projects) {
    try {
      await buildProject(project)
    } catch (err) {
      console.error(`❌ ${project} 构建失败:`, err.message)
      process.exit(1)
    }
  }
  
  // 生成索引页面
  generateIndexPage(projects)
  
  console.log('\n🎉 所有项目构建完成！')
  console.log(`📁 输出目录: ${path.join(__dirname, '../dist')}`)
}

main().catch(console.error)