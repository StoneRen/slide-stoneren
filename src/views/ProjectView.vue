<template>
  <div class="project-view">
    <header class="header">
      <button class="btn-back" @click="goBack">
        ← 返回首页
      </button>
      <h1>{{ projectName }}</h1>
      <div class="actions">
        <a :href="projectUrl" target="_blank" class="btn-new-window">
          在新窗口打开 ↗
        </a>
      </div>
    </header>
    
    <div class="iframe-container">
      <iframe 
        :src="projectUrl" 
        frameborder="0"
        allowfullscreen
        @load="onIframeLoad"
      ></iframe>
      <div v-if="loading" class="loading-overlay">
        <div class="spinner"></div>
        <p>加载中...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getProjectUrl } from '@/api/projects'

const props = defineProps({
  name: {
    type: String,
    required: true
  }
})

const router = useRouter()
const loading = ref(true)

const projectName = computed(() => props.name)
const projectUrl = computed(() => getProjectUrl(props.name))

function goBack() {
  router.push('/')
}

function onIframeLoad() {
  loading.value = false
}

onMounted(() => {
  // 设置页面标题
  document.title = `${projectName.value} - Slidev`
})
</script>

<style scoped>
.project-view {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #1a1a1a;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #2a2a2a;
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.header h1 {
  font-size: 1.5rem;
  font-weight: 600;
}

.btn-back,
.btn-new-window {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
}

.btn-back {
  background: transparent;
  border: 1px solid #555;
  color: white;
}

.btn-back:hover {
  background: #3a3a3a;
  border-color: #777;
}

.btn-new-window {
  background: #667eea;
  border: none;
  color: white;
  display: inline-block;
}

.btn-new-window:hover {
  background: #5568d3;
}

.iframe-container {
  flex: 1;
  position: relative;
  overflow: hidden;
}

.iframe-container iframe {
  width: 100%;
  height: 100%;
  border: none;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #1a1a1a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255, 255, 255, 0.2);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .header {
    padding: 0.75rem 1rem;
  }
  
  .header h1 {
    font-size: 1.2rem;
  }
  
  .btn-back,
  .btn-new-window {
    padding: 0.4rem 0.8rem;
    font-size: 0.85rem;
  }
}
</style>
