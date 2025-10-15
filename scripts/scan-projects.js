import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * 扫描 projects 目录，获取所有项目信息
 */
export function scanProjects() {
  const projectsDir = path.join(__dirname, '../projects')
  
  if (!fs.existsSync(projectsDir)) {
    return []
  }
  
  const projects = fs.readdirSync(projectsDir)
    .filter(file => {
      const fullPath = path.join(projectsDir, file)
      return fs.statSync(fullPath).isDirectory()
    })
    .map(name => {
      const projectPath = path.join(projectsDir, name)
      const metaPath = path.join(projectPath, 'meta.json')
      
      // 读取项目元数据（如果存在）
      let meta = {}
      if (fs.existsSync(metaPath)) {
        try {
          meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'))
        } catch (err) {
          console.warn(`读取 ${name}/meta.json 失败:`, err.message)
        }
      }
      
      return {
        name,
        title: meta.title || name,
        description: meta.description || '',
        author: meta.author || '',
        tags: meta.tags || [],
        createdAt: meta.createdAt || ''
      }
    })
  
  return projects
}

/**
 * 生成项目配置文件
 */
export function generateProjectsConfig() {
  const projects = scanProjects()
  const outputPath = path.join(__dirname, '../src/projects.json')
  
  fs.writeFileSync(outputPath, JSON.stringify(projects, null, 2))
  console.log(`✅ 生成项目配置: ${projects.length} 个项目`)
  
  return projects
}

// 如果直接运行此脚本
if (import.meta.url === `file://${process.argv[1]}`) {
  generateProjectsConfig()
}
