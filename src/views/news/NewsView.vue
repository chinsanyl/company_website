<template>
  <div class="news-page">
    <div class="page-banner">
      <h1>{{ t("news.title") }}</h1>
      <p>{{ t("news.subtitle") }}</p>
    </div>

    <div class="page-content">
      <div v-if="loading" class="center-tip">{{ t("news.loading") }}</div>
      <div v-else-if="newsList.length > 0" class="news-list">
        <div
          v-for="item in newsList"
          :key="item.id"
          class="news-card"
          @click="expandedId = expandedId === item.id ? null : item.id"
        >
          <div class="news-header">
            <div class="news-meta">
              <span class="news-date">{{ formatDate(item.published_at) }}</span>
              <h3 class="news-title">{{ item.title }}</h3>
            </div>
            <el-icon>
              <ArrowDown v-if="expandedId !== item.id" />
              <ArrowUp v-else />
            </el-icon>
          </div>
          <!-- 展开后显示正文（Markdown 渲染） -->
          <div v-if="expandedId === item.id" class="news-body">
            <MdPreview :modelValue="item.content" />
          </div>
        </div>
      </div>
      <el-empty v-else :description="t('news.noData')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { MdPreview } from "md-editor-v3";
import "md-editor-v3/lib/preview.css";
import { supabase } from "@/lib/supabase";
import { ElMessage } from "element-plus";

const { t, locale } = useI18n();

interface NewsItem {
  id: string;
  title: string;
  content: string;
  published_at: string;
}

const newsList = ref<NewsItem[]>([]);
const loading = ref(false);
// 当前展开的新闻 id
const expandedId = ref<string | null>(null);

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString(locale.value === "en" ? "en-US" : "zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

onMounted(async () => {
  loading.value = true;
  const { data, error } = await supabase
    .from("news")
    .select("id, title, content, published_at")
    .order("published_at", { ascending: false });
  if (error) {
    ElMessage.error(t("news.loadFail"));
  } else {
    newsList.value = data ?? [];
  }
  loading.value = false;
});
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
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
}
.center-tip {
  text-align: center;
  padding: 60px;
  color: #999;
}
.news-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.news-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: box-shadow 0.2s;
}
.news-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}
.news-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.news-meta {
  flex: 1;
}
.news-date {
  font-size: 12px;
  color: #999;
  display: block;
  margin-bottom: 4px;
}
.news-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a2a3a;
  margin: 0;
}
.news-body {
  margin-top: 16px;
  border-top: 1px solid #eee;
  padding-top: 16px;
}
</style>
