<template>
  <div class="about-page">
    <div class="page-banner">
      <h1>{{ t("about.title") }}</h1>
      <p>{{ t("about.subtitle") }}</p>
    </div>
    <div class="page-content">
      <div class="about-grid">
        <!-- 公司简介 -->
        <div class="about-text">
          <h2>{{ t("about.companyIntro") }}</h2>
          <p>{{ t("about.intro1") }}</p>
          <p>{{ t("about.intro2") }}</p>
          <el-divider />
          <div class="about-stats">
            <div class="stat-item">
              <span class="stat-num">10+</span>
              <span class="stat-label">{{ t("about.statsYears") }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">500+</span>
              <span class="stat-label">{{ t("about.statsProjects") }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">100+</span>
              <span class="stat-label">{{ t("about.statsClients") }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">50+</span>
              <span class="stat-label">{{ t("about.statsTeam") }}</span>
            </div>
          </div>
        </div>

        <!-- 联系方式（纯展示） -->
        <div class="contact-card">
          <h2>{{ t("about.contact") }}</h2>
          <div class="contact-items">
            <div class="contact-item">
              <el-icon><Phone /></el-icon>
              <span>0731-12345678</span>
            </div>
            <div class="contact-item">
              <el-icon><Message /></el-icon>
              <span>chenyaoli@westwale.com</span>
            </div>
            <div class="contact-item">
              <el-icon><Location /></el-icon>
              <span>长沙市高新区环创企业广场B8栋</span>
            </div>
          </div>

          <el-divider />
          <h3 class="contact-tip">{{ t("about.welcome") }}</h3>
          <p class="contact-desc">
            {{ t("about.contactDesc1") }}<br />
            {{ t("about.contactDesc2") }}<br />
            {{ t("about.contactDesc3") }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
const { t } = useI18n();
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
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}
@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
.about-text h2,
.contact-card h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1a2a3a;
  margin: 0 0 16px;
}
.about-text p {
  font-size: 14px;
  color: #555;
  line-height: 1.8;
  margin: 0 0 12px;
}
.about-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  text-align: center;
}
.stat-num {
  display: block;
  font-size: 28px;
  font-weight: 800;
  color: #409eff;
}
.stat-label {
  font-size: 12px;
  color: #888;
}
.contact-card {
  background: #f8fafd;
  border-radius: 16px;
  padding: 32px;
  border: 1px solid #e8f0fe;
}
.contact-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #444;
}
.contact-tip {
  font-size: 16px;
  color: #303133;
  margin: 0 0 12px;
}
.contact-desc {
  font-size: 14px;
  color: #666;
  line-height: 2;
  margin: 0;
}
</style>
