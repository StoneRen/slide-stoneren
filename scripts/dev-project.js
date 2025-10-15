import { spawn } from 'child_process'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// 从命令行参数获取项目名称
const projectName = process.argv[2]

if (!projectName) {
  console.error('❌ 请指定项目名称')
  console.log('\n使用方法: pnpm dev:project <项目名称>')
  console.log('示例: pnpm dev:project project-a')
  process.exit(1)
}

const projectPath = path.join(__dirname, '../projects', projectName)

console.log(`\n🚀 启动项目: ${projectName}`)
console.log(`📁 路径: ${projectPath}\n`)

// 启动 Slidev
const slidev = spawn('npx', [
  'slidev',
  'slides.md',
  '--open'
], {
  cwd: projectPath,
  stdio: 'inherit',
  shell: true
})

slidev.on('error', (err) => {
  console.error('❌ 启动失败:', err)
  process.exit(1)
})

slidev.on('close', (code) => {
  console.log(`\n👋 项目已关闭 (退出码: ${code})`)
  process.exit(code ?? 0)
})
