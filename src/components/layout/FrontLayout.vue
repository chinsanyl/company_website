<template>
  <!-- 前台公共布局：顶部导航 + 页面内容 + 页脚 -->
  <el-container class="front-layout" direction="vertical">
    <AppHeader />
    <el-main class="front-main">
      <RouterView />
    </el-main>
    <AppFooter />
  </el-container>
</template>

<script setup lang="ts">
import AppHeader from "@/components/layout/AppHeader.vue";
import AppFooter from "@/components/layout/AppFooter.vue";
</script>

<style scoped>
.front-layout {
  min-height: 100vh;
  background: #f5f7fa;
}
.front-main {
  padding: 0;
  flex: 1;
  /* 顶部导航栏 fixed 定位，需留出 70px 防止内容被遮挡
     首页 Hero Banner 全屏效果通过自身负 margin-top 实现 */
  padding-top: 70px;
}
</style>
