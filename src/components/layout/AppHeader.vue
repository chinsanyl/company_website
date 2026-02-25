<template>
  <!-- 顶部导航栏 -->
  <el-header class="app-header" :class="{ 'header-solid': isScrolled }" height="70px">
    <div class="header-inner">
      <!-- Logo + 公司名 -->
      <div class="logo-area" @click="router.push('/')">
        <img src="@/assets/logo.png" alt="西鲸电子" class="logo-img" />
        <span class="company-name">西鲸电子科技</span>
      </div>

      <!-- 主导航 -->
      <el-menu
        mode="horizontal"
        :default-active="activeRoute"
        class="nav-menu"
        :ellipsis="false"
        @select="handleNav"
      >
        <el-menu-item index="/">{{ t("nav.home") }}</el-menu-item>
        <el-menu-item index="/products">{{ t("nav.products") }}</el-menu-item>
        <el-menu-item index="/news">{{ t("nav.news") }}</el-menu-item>
        <el-menu-item index="/honors">{{ t("nav.honors") }}</el-menu-item>
        <el-menu-item index="/about">{{ t("nav.about") }}</el-menu-item>
      </el-menu>

      <!-- 语言切换 -->
      <div
        class="lang-switch"
        @click="toggleLang"
        :title="locale === 'zh' ? 'Switch to English' : '切换中文'"
      >
        <span class="lang-btn">
          <span :class="['lang-item', locale === 'zh' ? 'active' : '']">中</span>
          <span class="lang-sep">/</span>
          <span :class="['lang-item', locale === 'en' ? 'active' : '']">EN</span>
        </span>
      </div>
    </div>
  </el-header>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";

const router = useRouter();
const route = useRoute();
const { t, locale } = useI18n();

// ===== 切换语言 =====
const toggleLang = () => {
  const next = locale.value === "zh" ? "en" : "zh";
  locale.value = next;
  // 记住用户选择
  localStorage.setItem("xijing_locale", next);
};

// ===== 滚动透明逻辑 =====
const scrolled = ref(false);
const handleScroll = () => {
  scrolled.value = window.scrollY > 80;
};

onMounted(() => {
  scrolled.value = window.scrollY > 80;
  window.addEventListener("scroll", handleScroll, { passive: true });
});
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

// 是否在首页（首页透明，其他页固色）
const isHome = computed(() => route.path === "/");
const isScrolled = computed(() => !isHome.value || scrolled.value);

// ===== 路由高亮 =====
const activeRoute = computed(() => {
  if (route.path.startsWith("/products")) return "/products";
  if (route.path.startsWith("/news")) return "/news";
  if (route.path.startsWith("/honors")) return "/honors";
  if (route.path.startsWith("/about")) return "/about";
  return "/";
});

const handleNav = (path: string) => {
  router.push(path);
};
</script>

<style scoped>
.app-header {
  background: transparent;
  box-shadow: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition:
    background 0.3s ease,
    box-shadow 0.3s ease;
}
.app-header.header-solid {
  background: #0a1628;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
}
.header-inner {
  display: flex;
  align-items: center;
  height: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  gap: 32px;
}
.logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  flex-shrink: 0;
}
.logo-img {
  height: 44px;
  width: 44px;
  object-fit: contain;
  border-radius: 4px;
  background: #fff;
  padding: 2px;
}
.company-name {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  letter-spacing: 1px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
}
.nav-menu {
  flex: 1;
  background: transparent;
  border-bottom: none;
}
:deep(.el-menu--horizontal > .el-menu-item) {
  color: #e0ecff;
  border-bottom: 2px solid transparent;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
:deep(.el-menu--horizontal > .el-menu-item.is-active),
:deep(.el-menu--horizontal > .el-menu-item:hover) {
  color: #409eff;
  border-bottom-color: #409eff;
  background: transparent;
}
:deep(.el-menu--horizontal > .el-menu-item:not(.is-disabled):hover) {
  background: transparent !important;
}

/* ===== 语言切换按钮 ===== */
.lang-switch {
  flex-shrink: 0;
  cursor: pointer;
  user-select: none;
}
.lang-btn {
  display: flex;
  align-items: center;
  gap: 2px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 4px 14px;
  transition: background 0.2s;
}
.lang-btn:hover {
  background: rgba(64, 158, 255, 0.25);
  border-color: rgba(64, 158, 255, 0.5);
}
.lang-item {
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.2s;
}
.lang-item.active {
  color: #fff;
  font-weight: 700;
}
.lang-sep {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  margin: 0 2px;
}
</style>
