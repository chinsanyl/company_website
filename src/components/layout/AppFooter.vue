<template>
  <!-- 页脚 -->
  <el-footer class="app-footer" height="auto">
    <div class="footer-inner">
      <div class="footer-columns">
        <!-- 公司信息 -->
        <div class="footer-col">
          <h3 class="footer-logo">西鲸电子科技</h3>
          <p class="footer-desc">{{ t("footer.slogan") }}<br />{{ t("footer.slogan2") }}</p>
        </div>

        <!-- 快速导航 -->
        <div class="footer-col">
          <h4 class="footer-title">{{ t("footer.quickNav") }}</h4>
          <ul class="footer-links">
            <li>
              <router-link to="/">{{ t("nav.home") }}</router-link>
            </li>
            <li>
              <router-link to="/products">{{ t("nav.products") }}</router-link>
            </li>
            <li>
              <router-link to="/news">{{ t("nav.news") }}</router-link>
            </li>
            <li>
              <router-link to="/about">{{ t("nav.about") }}</router-link>
            </li>
          </ul>
        </div>

        <!-- 联系方式 -->
        <div class="footer-col">
          <h4 class="footer-title">{{ t("footer.contact") }}</h4>
          <ul class="footer-contact">
            <li>📧 chenyaoli@westwale.com</li>
            <li>📞 0731-12345678</li>
            <li>📍 长沙市高新区环创企业广场B8栋</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>{{ t("footer.copyright") }} &nbsp;|&nbsp; {{ t("footer.icp") }}</span>
      </div>
    </div>
  </el-footer>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
const { t } = useI18n();
</script>

<style scoped>
.app-footer {
  background: #0a1628;
  color: #c0cedf;
  padding: 40px 20px 20px;
}
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
}
.footer-columns {
  display: flex;
  gap: 60px;
  flex-wrap: wrap;
  margin-bottom: 30px;
}
.footer-col {
  flex: 1;
  min-width: 160px;
}
.footer-logo {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 12px;
}
.footer-desc {
  font-size: 13px;
  line-height: 1.8;
  color: #8a9bb0;
}
.footer-title {
  font-size: 15px;
  color: #fff;
  margin: 0 0 14px;
}
.footer-links,
.footer-contact {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.footer-links a {
  color: #8a9bb0;
  text-decoration: none;
  font-size: 13px;
  transition: color 0.2s;
}
.footer-links a:hover {
  color: #409eff;
}
.footer-contact li {
  font-size: 13px;
  color: #8a9bb0;
}
.footer-bottom {
  border-top: 1px solid #1e3050;
  padding-top: 20px;
  text-align: center;
  font-size: 12px;
  color: #5a6a7a;
}
</style>
