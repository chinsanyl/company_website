<template>
  <div class="dashboard">
    <el-row :gutter="20" class="stat-row">
      <el-col :xs="24" :sm="12" :md="6" v-for="s in stats" :key="s.label">
        <div class="stat-card">
          <span class="stat-icon">{{ s.icon }}</span>
          <h2 class="stat-num">{{ s.value }}</h2>
          <p class="stat-label">{{ s.label }}</p>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :sm="24" :md="12">
        <el-card header="快捷操作">
          <div class="quick-links">
            <el-button type="primary" @click="router.push('/admin/products')">
              <el-icon><Box /></el-icon> 管理产品资料
            </el-button>
            <el-button type="success" @click="router.push('/admin/news')">
              <el-icon><Tickets /></el-icon> 管理新闻
            </el-button>
            <el-button @click="router.push('/')" plain>
              <el-icon><Monitor /></el-icon> 查看前台
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { supabase } from "@/lib/supabase";

const router = useRouter();

const stats = ref([
  { icon: "📦", label: "产品数量", value: "—" },
  { icon: "📰", label: "新闻数量", value: "—" },
]);

onMounted(async () => {
  // 并行获取统计数量
  const [prodRes, newsRes] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("news").select("id", { count: "exact", head: true }),
  ]);
  // 使用可选链防止 stats 数组越界
  const s0 = stats.value[0];
  const s1 = stats.value[1];
  if (s0) s0.value = String(prodRes.count ?? 0);
  if (s1) s1.value = String(newsRes.count ?? 0);
});
</script>

<style scoped>
.dashboard {
  padding: 4px;
}
.stat-row {
  margin-bottom: 0;
}
.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}
.stat-icon {
  font-size: 32px;
  display: block;
  margin-bottom: 8px;
}
.stat-num {
  font-size: 32px;
  font-weight: 700;
  color: #409eff;
  margin: 0 0 8px;
}
.stat-label {
  font-size: 13px;
  color: #666;
  margin: 0;
}
.quick-links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
