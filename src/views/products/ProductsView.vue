<template>
  <div class="products-page">
    <!-- 页面 Banner -->
    <div class="page-banner">
      <h1>{{ t("products.title") }}</h1>
      <p>{{ t("products.subtitle") }}</p>
    </div>

    <div class="page-content">
      <!-- 分类筛选 -->
      <div class="filter-bar">
        <el-radio-group v-model="activeCategory" @change="loadProducts">
          <el-radio-button value="">{{ t("products.all") }}</el-radio-button>
          <el-radio-button value="display">{{ t("products.display") }}</el-radio-button>
          <el-radio-button value="controller">{{ t("products.controller") }}</el-radio-button>
          <el-radio-button value="gateway">{{ t("products.gateway") }}</el-radio-button>
          <el-radio-button value="solution">{{ t("products.solution") }}</el-radio-button>
        </el-radio-group>
      </div>

      <!-- 加载中 -->
      <div v-if="loading" class="center-tip">
        <el-icon class="loading-icon"><Loading /></el-icon> {{ t("products.loading") }}
      </div>

      <!-- 产品列表 -->
      <div v-else-if="products.length > 0" class="product-grid">
        <div v-for="item in products" :key="item.id" class="product-card">
          <!-- 封面图 -->
          <div class="card-cover">
            <img v-if="item.cover_url" :src="item.cover_url" :alt="item.name" />
            <div v-else class="cover-placeholder">🖥️</div>
          </div>
          <div class="card-body">
            <h3 class="card-name">{{ item.name }}</h3>
            <p class="card-desc">{{ item.description }}</p>
            <div class="card-actions">
              <el-tag size="small" type="info">{{ categoryLabel(item.category) }}</el-tag>
              <el-button
                v-if="item.file_path"
                size="small"
                type="primary"
                @click="downloadFile(item)"
              >
                <el-icon><Download /></el-icon> {{ t("products.download") }}
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <el-empty v-else :description="t('products.noData')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { supabase } from "@/lib/supabase";
import { ElMessage } from "element-plus";

const { t } = useI18n();

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  file_path: string;
  cover_url: string;
}

const products = ref<Product[]>([]);
const activeCategory = ref("");
const loading = ref(false);

const categoryLabel = (cat: string) => {
  const map: Record<string, string> = {
    display: t("products.display"),
    controller: t("products.controller"),
    gateway: t("products.gateway"),
    solution: t("products.solution"),
  };
  return map[cat] ?? cat;
};

// 从 Supabase 加载产品列表
const loadProducts = async () => {
  loading.value = true;
  let query = supabase.from("products").select("*").order("created_at", { ascending: false });
  if (activeCategory.value) {
    query = query.eq("category", activeCategory.value);
  }
  const { data, error } = await query;
  if (error) {
    ElMessage.error(t("products.loadFail"));
  } else {
    products.value = data ?? [];
  }
  loading.value = false;
};

// 下载产品资料
const downloadFile = async (item: Product) => {
  const { data } = supabase.storage.from("products").getPublicUrl(item.file_path);
  if (data?.publicUrl) {
    window.open(data.publicUrl, "_blank");
  } else {
    ElMessage.error(t("products.downloadFail"));
  }
};

onMounted(loadProducts);
</script>

<style scoped>
.page-banner {
  background: linear-gradient(135deg, #0a1628, #1a3a6b);
  color: #fff;
  text-align: center;
  padding: 60px 20px;
}
.page-banner h1 {
  font-size: 36px;
  margin: 0 0 12px;
}
.page-banner p {
  color: #c0cedf;
  font-size: 15px;
  margin: 0;
}
.page-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}
.filter-bar {
  margin-bottom: 32px;
}
.center-tip {
  text-align: center;
  padding: 60px;
  color: #999;
}
.loading-icon {
  font-size: 24px;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}
.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}
.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.card-cover {
  height: 180px;
  background: #f0f2f5;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cover-placeholder {
  font-size: 60px;
}
.card-body {
  padding: 16px;
}
.card-name {
  font-size: 16px;
  font-weight: 600;
  color: #1a2a3a;
  margin: 0 0 8px;
}
.card-desc {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
