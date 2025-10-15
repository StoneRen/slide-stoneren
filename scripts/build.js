import { spawn } from 'child_process'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { generateProjectsConfig, scanProjects } from './scan-projects.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// 构建 Vue 应用
function buildVueApp() {
  return new Promise((resolve, reject) => {
    console.log('\n📦 构建 Vue 应用...')
    
    const vite = spawn('npx', ['vite', 'build'], {
      cwd: path.join(__dirname, '..'),
      stdio: 'inherit',
      shell: true
    })
    
    vite.on('close', (code) => {
      if (code === 0) {
        console.log('✅ Vue 应用构建完成')
        resolve()
      } else {
        reject(new Error('Vue 应用构建失败'))
      }
    })
    
    vite.on('error', reject)
  })
}

// 构建单个 Slidev 项目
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



// 主函数
async function main() {
  console.log('🚀 开始构建所有项目...\n')
  
  // 1. 生成项目配置文件
  console.log('📝 扫描项目...')
  const projects = generateProjectsConfig()
  
  if (projects.length === 0) {
    console.log('⚠️  没有找到任何项目')
    return
  }
  
  console.log(`找到 ${projects.length} 个项目: ${projects.map(p => p.name).join(', ')}`)
  
  // 2. 构建 Vue 应用
  try {
    await buildVueApp()
  } catch (err) {
    console.error('❌ Vue 应用构建失败:', err.message)
    process.exit(1)
  }
  
  // 3. 依次构建所有 Slidev 项目
  for (const project of projects) {
    try {
      await buildProject(project.name)
    } catch (err) {
      console.error(`❌ ${project.name} 构建失败:`, err.message)
      process.exit(1)
    }
  }
  
  console.log('\n🎉 所有项目构建完成！')
  console.log(`📁 输出目录: ${path.join(__dirname, '../dist')}`)
}

main().catch(console.error)