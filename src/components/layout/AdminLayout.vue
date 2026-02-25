<template>
  <!-- 后台管理布局：侧边栏 + 主内容区 -->
  <el-container class="admin-layout">
    <!-- 侧边导航 -->
    <el-aside width="220px" class="admin-aside">
      <div class="admin-logo">
        <span>⚙️ 管理后台</span>
      </div>
      <el-menu
        :default-active="activeRoute"
        class="admin-menu"
        @select="handleNav"
      >
        <el-menu-item index="/admin">
          <el-icon><DataAnalysis /></el-icon>
          <span>控制台</span>
        </el-menu-item>
        <el-menu-item index="/admin/products">
          <el-icon><Box /></el-icon>
          <span>产品资料管理</span>
        </el-menu-item>
        <el-menu-item index="/admin/news">
          <el-icon><Tickets /></el-icon>
          <span>新闻管理</span>
        </el-menu-item>
      </el-menu>

      <!-- 退出登录 -->
      <div class="admin-logout">
        <el-button text @click="handleLogout">
          <el-icon><SwitchButton /></el-icon> 退出登录
        </el-button>
      </div>
    </el-aside>

    <!-- 右侧主内容 -->
    <el-container direction="vertical">
      <el-header class="admin-header" height="56px">
        <span class="admin-title">{{ pageTitle }}</span>
      </el-header>
      <el-main class="admin-main">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { supabase } from '@/lib/supabase'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()

const activeRoute = computed(() => route.path)

// 根据路由显示页面标题
const pageTitle = computed(() => {
  const map: Record<string, string> = {
    '/admin': '控制台',
    '/admin/products': '产品资料管理',
    '/admin/news': '新闻管理',
  }
  return map[route.path] ?? '管理后台'
})

const handleNav = (path: string) => {
  router.push(path)
}

// 退出登录
const handleLogout = async () => {
  await supabase.auth.signOut()
  ElMessage.success('已退出登录')
  router.push('/admin/login')
}
</script>

<style scoped>
.admin-layout {
  height: 100vh;
  background: #f0f2f5;
}
.admin-aside {
  background: #0a1628;
  display: flex;
  flex-direction: column;
}
.admin-logo {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  border-bottom: 1px solid #1e3050;
}
.admin-menu {
  background: transparent;
  border: none;
  flex: 1;
}
:deep(.el-menu-item) {
  color: #c0cedf;
}
:deep(.el-menu-item.is-active),
:deep(.el-menu-item:hover) {
  background: #1e3050 !important;
  color: #409eff;
}
.admin-logout {
  padding: 16px;
  border-top: 1px solid #1e3050;
}
:deep(.admin-logout .el-button) {
  color: #8a9bb0;
  width: 100%;
}
:deep(.admin-logout .el-button:hover) {
  color: #f56c6c;
}
.admin-header {
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
}
.admin-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}
.admin-main {
  padding: 20px;
  overflow-y: auto;
}
</style>
