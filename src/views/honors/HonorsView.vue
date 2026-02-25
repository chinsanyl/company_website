<template>
  <div class="honors-page">
    <!-- 页面 Banner -->
    <div class="page-banner">
      <h1>{{ t("honors.title") }}</h1>
      <p>{{ t("honors.subtitle") }}</p>
    </div>

    <div class="page-content">
      <!-- 资质证书区块 -->
      <section class="honors-section">
        <h2 class="section-title">{{ t("honors.sectionTitle") }}</h2>
        <div class="honors-grid" v-if="certList.length > 0">
          <div v-for="cert in certList" :key="cert.id" class="honor-card">
            <div class="cert-img-wrap">
              <img v-if="cert.image_url" :src="cert.image_url" :alt="cert.name" class="cert-img" />
              <div v-else class="cert-placeholder">
                <el-icon size="48"><Medal /></el-icon>
              </div>
            </div>
            <div class="cert-info">
              <h3>{{ cert.name }}</h3>
              <p v-if="cert.issuer">{{ t("honors.issuer") }}{{ cert.issuer }}</p>
              <p v-if="cert.year">{{ t("honors.year") }}{{ cert.year }}</p>
            </div>
          </div>
        </div>
        <!-- 空状态占位 -->
        <div v-else class="honors-placeholder">
          <div class="placeholder-grid">
            <div v-for="n in 6" :key="n" class="placeholder-card">
              <el-icon size="40" color="#c0cedf"><Medal /></el-icon>
              <p>{{ (tm("honors.placeholders") as string[])[n - 1] }}</p>
            </div>
          </div>
          <p class="placeholder-tip">{{ t("honors.pending") }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { supabase } from "@/lib/supabase";

const { t, tm } = useI18n();

interface CertItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  image_url: string;
}

const certList = ref<CertItem[]>([]);

onMounted(async () => {
  // 尝试从 Supabase 读取荣誉资质数据
  const { data } = await supabase.from("honors").select("*").order("year", { ascending: false });
  if (data && data.length > 0) {
    certList.value = data;
  }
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
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
}
.honors-section {
  margin-bottom: 60px;
}
.section-title {
  font-size: 24px;
  font-weight: 700;
  color: #1a2a3a;
  margin: 0 0 32px;
  padding-bottom: 12px;
  border-bottom: 2px solid #409eff;
  display: inline-block;
}
.honors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}
.honor-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}
.honor-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.cert-img-wrap {
  height: 200px;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cert-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 12px;
}
.cert-info {
  padding: 16px;
}
.cert-info h3 {
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 8px;
  color: #1a2a3a;
}
.cert-info p {
  font-size: 13px;
  color: #666;
  margin: 4px 0;
}
.honors-placeholder {
  text-align: center;
}
.placeholder-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}
.placeholder-card {
  background: #fff;
  border-radius: 12px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px dashed #c0cedf;
}
.placeholder-card p {
  font-size: 13px;
  color: #8a9bb0;
  white-space: pre-line;
  text-align: center;
  margin: 0;
}
.placeholder-tip {
  font-size: 13px;
  color: #aaa;
  margin-top: 8px;
}
</style>
