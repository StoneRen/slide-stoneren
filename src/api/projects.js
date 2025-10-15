/**
 * 获取所有项目列表
 */
export async function getProjects() {
  // 开发环境：从 API 获取
  if (import.meta.env.DEV) {
    try {
      const response = await fetch('/api/projects')
      const data = await response.json()
      return data.projects || []
    } catch (err) {
      console.error('获取项目列表失败:', err)
      return []
    }
  }
  
  // 生产环境：从构建时生成的 JSON 获取
  try {
    const projects = await import('../projects.json')
    return projects.default || []
  } catch (err) {
    console.error('加载项目配置失败:', err)
    return []
  }
}

/**
 * 获取项目的 Slidev URL
 */
export function getProjectUrl(projectName, isDev = import.meta.env.DEV) {
  if (isDev) {
    // 开发环境：返回独立的 Slidev 端口
    const basePort = 3100
    const projects = ['mao', 'niu'] // 这里可以动态获取
    const index = projects.indexOf(projectName)
    const port = basePort + (index >= 0 ? index : 0)
    return `http://localhost:${port}`
  }
  
  // 生产环境：返回相对路径
  return `/${projectName}/`
}
