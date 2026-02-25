import { createRouter, createWebHistory } from "vue-router";
import { supabase } from "@/lib/supabase";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // 切换路由时滚动到顶部
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    // ===== 前台公开路由 =====
    {
      path: "/",
      component: () => import("@/components/layout/FrontLayout.vue"),
      children: [
        {
          path: "",
          name: "home",
          component: () => import("@/views/home/HomeView.vue"),
        },
        {
          path: "products",
          name: "products",
          component: () => import("@/views/products/ProductsView.vue"),
        },
        {
          path: "news",
          name: "news",
          component: () => import("@/views/news/NewsView.vue"),
        },
        {
          path: "about",
          name: "about",
          component: () => import("@/views/about/AboutView.vue"),
        },
        {
          path: "honors",
          name: "honors",
          component: () => import("@/views/honors/HonorsView.vue"),
        },
      ],
    },

    // ===== 后台管理路由（需要登录） =====
    {
      path: "/admin/login",
      name: "admin-login",
      component: () => import("@/views/admin/LoginView.vue"),
    },
    {
      path: "/admin",
      component: () => import("@/components/layout/AdminLayout.vue"),
      // meta.requiresAuth 标记需要登录的路由
      meta: { requiresAuth: true },
      children: [
        {
          path: "",
          name: "admin-dashboard",
          component: () => import("@/views/admin/DashboardView.vue"),
        },
        {
          path: "products",
          name: "admin-products",
          component: () => import("@/views/admin/ProductMgmtView.vue"),
        },
        {
          path: "news",
          name: "admin-news",
          component: () => import("@/views/admin/NewsMgmtView.vue"),
        },
      ],
    },
  ],
});

// ===== 全局路由守卫 =====
// 访问 /admin/* 时检查登录状态，未登录跳转到登录页
router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      return { name: "admin-login" };
    }
  }
});

export default router;
