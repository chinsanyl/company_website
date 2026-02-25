<template>
  <div class="home-page">
    <!-- ===== Hero 走马灯 ===== -->
    <section class="hero-carousel-wrap">
      <el-carousel
        :interval="5000"
        arrow="always"
        height="100%"
        class="hero-carousel"
        :autoplay="true"
      >
        <!-- Slide 1：品牌主打 -->
        <el-carousel-item class="slide slide-brand">
          <div class="slide-inner">
            <div class="brand-left">
              <h1 class="hero-title">
                {{ t("home.heroTitle") }}<br />
                <span class="highlight">{{ t("home.heroHighlight") }}</span>
              </h1>
              <p class="hero-subtitle">{{ t("home.heroSubtitle") }}</p>
              <div class="hero-actions">
                <el-button type="primary" size="large" @click="router.push('/products')">
                  {{ t("home.viewProducts") }}
                </el-button>
                <el-button size="large" @click="router.push('/about')" class="btn-ghost">
                  {{ t("home.aboutUs") }}
                </el-button>
              </div>
            </div>
            <div class="brand-right">
              <div class="hero-badge" v-for="b in badges" :key="b.text">
                <span class="badge-num">{{ b.num }}</span>
                <span class="badge-text">{{ b.text }}</span>
              </div>
            </div>
          </div>
        </el-carousel-item>

        <!-- Slide 2：最新产品推荐 -->
        <el-carousel-item class="slide slide-product">
          <div
            class="slide-inner slide-clickable"
            @click="latestProduct && router.push('/products')"
          >
            <div class="slide-tag">新品推荐</div>
            <div v-if="latestProduct" class="product-slide-content">
              <h2 class="slide-title">{{ latestProduct.name }}</h2>
              <p class="slide-desc">{{ latestProduct.description || "点击了解更多产品详情" }}</p>
              <el-tag :type="''" class="cat-tag">
                {{ categoryLabel(latestProduct.category) }}
              </el-tag>
              <div class="slide-action">
                <el-button type="primary" size="large">查看产品详情 →</el-button>
              </div>
            </div>
            <div v-else class="slide-placeholder">
              <p>🔧 产品资料加载中，请先配置 Supabase</p>
            </div>
          </div>
        </el-carousel-item>

        <!-- Slide 3：最新动态 -->
        <el-carousel-item class="slide slide-news">
          <div class="slide-inner slide-clickable" @click="latestNews && router.push('/news')">
            <div class="slide-tag">{{ t("home.slideNews") }}</div>
            <div v-if="latestNews" class="news-slide-content">
              <span class="news-slide-date">{{ formatDate(latestNews.published_at) }}</span>
              <h2 class="slide-title">{{ latestNews.title }}</h2>
              <p class="slide-desc">{{ newsExcerpt(latestNews.content) }}</p>
              <div class="slide-action">
                <el-button type="primary" size="large">{{ t("home.slideNewsBtn") }}</el-button>
              </div>
            </div>
            <div v-else class="slide-placeholder">
              <p>{{ t("home.slidePlaceholderNews") }}</p>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>

    <!-- ===== 核心优势 ===== -->
    <section class="section">
      <div class="section-inner">
        <div class="section-header">
          <h2 class="section-title">{{ t("home.advantagesTitle") }}</h2>
          <p class="section-sub">{{ t("home.advantagesSub") }}</p>
        </div>
        <div class="feature-grid">
          <div v-for="f in features" :key="f.title" class="feature-card">
            <div class="feature-icon-wrap">
              <span class="feature-icon">{{ f.icon }}</span>
            </div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 主营产品 ===== -->
    <section class="section section-dark">
      <div class="section-inner">
        <div class="section-header">
          <h2 class="section-title light">{{ t("home.productsTitle") }}</h2>
          <p class="section-sub light">{{ t("home.productsSub") }}</p>
        </div>
        <div class="product-highlights">
          <div
            v-for="p in products"
            :key="p.title"
            class="product-card"
            @click="router.push('/products')"
          >
            <div class="product-icon">{{ p.icon }}</div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
            <div class="product-tags">
              <el-tag v-for="tag in p.tags" :key="tag" size="small" effect="plain" class="p-tag">{{
                tag
              }}</el-tag>
            </div>
            <div class="product-arrow">{{ t("home.learnMore") }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { supabase } from "@/lib/supabase";

const router = useRouter();
const { t, tm } = useI18n();

// ===== 走马灯数据 =====
interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
}
interface NewsItem {
  id: string;
  title: string;
  content: string;
  published_at: string;
}

const latestProduct = ref<Product | null>(null);
const latestNews = ref<NewsItem | null>(null);

const categoryLabel = (cat: string) => {
  const map: Record<string, string> = {
    display: t("products.display"),
    controller: t("products.controller"),
    gateway: t("products.gateway"),
    solution: t("products.solution"),
  };
  return map[cat] ?? cat;
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString(t("home.heroTitle") === "Home" ? "en-US" : "zh-CN");

const newsExcerpt = (content: string) => content.replace(/[#*>`_\[\]]/g, "").slice(0, 100) + "...";

// ===== 品牌徽章（响应式，随语言切换更新）=====
const badges = computed(() => [
  { num: "10+", text: t("home.badges.years") },
  { num: "500+", text: t("home.badges.projects") },
  { num: "100+", text: t("home.badges.clients") },
]);

// ===== 核心优势（computed，语言切换自动响应）=====
const featureIcons = ["🔬", "🏆", "⚡", "🛡️"];
const features = computed(() =>
  (tm("home.advantages") as Array<{ title: string; desc: string }>).map((item, i) => ({
    icon: featureIcons[i],
    title: item.title,
    desc: item.desc,
  })),
);

// ===== 主营产品（computed）=====
const productIcons = ["🖥️", "🎛️", "🌐", "⚙️"];
const products = computed(() =>
  (tm("home.products") as Array<{ title: string; desc: string; tags: string[] }>).map(
    (item, i) => ({
      icon: productIcons[i],
      title: item.title,
      desc: item.desc,
      tags: item.tags,
    }),
  ),
);

onMounted(async () => {
  const [prodRes, newsRes] = await Promise.all([
    supabase
      .from("products")
      .select("id,name,description,category")
      .order("created_at", { ascending: false })
      .limit(1),
    supabase
      .from("news")
      .select("id,title,content,published_at")
      .order("published_at", { ascending: false })
      .limit(1),
  ]);
  if (prodRes.data && prodRes.data.length > 0) latestProduct.value = prodRes.data[0] ?? null;
  if (newsRes.data && newsRes.data.length > 0) latestNews.value = newsRes.data[0] ?? null;
});
</script>

<style scoped>
/* ===== 走马灯 Hero 区域 ===== */
.hero-carousel-wrap {
  /* 上移 70px 覆盖 padding-top，实现全屏效果 */
  margin-top: -70px;
  height: calc(100vh - 0px);
  min-height: 560px;
  max-height: 760px;
  background: linear-gradient(135deg, #0a1628 0%, #1a3a6b 60%, #0d2a52 100%);
}

.hero-carousel {
  height: 100%;
}

/* 走马灯指示器 —— 内置底部居中 */
:deep(.el-carousel__container) {
  height: calc(100% - 50px);
}
/* 指示器内置在轮播底部 */
:deep(.el-carousel__indicators) {
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}
:deep(.el-carousel__indicator .el-carousel__button) {
  background: rgba(255, 255, 255, 0.35);
  width: 28px;
  height: 3px;
  border-radius: 2px;
  transition: all 0.3s;
}
:deep(.el-carousel__indicator.is-active .el-carousel__button) {
  background: #409eff;
  width: 44px;
}
:deep(.el-carousel__arrow) {
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(4px);
}
:deep(.el-carousel__arrow:hover) {
  background: rgba(64, 158, 255, 0.4);
}

.slide {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slide-inner {
  max-width: 1200px;
  width: 100%;
  padding: 0 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}

/* 品牌滑块：左右两栏 */
.slide-brand .slide-inner {
  flex-direction: row;
  align-items: center;
  gap: 60px;
}
.brand-left {
  flex: 1;
}
.brand-right {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  flex-shrink: 0;
}

.hero-title {
  font-size: 52px;
  font-weight: 900;
  line-height: 1.25;
  color: #fff;
  margin: 0 0 18px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.3);
}
.highlight {
  color: #409eff;
}
.hero-subtitle {
  font-size: 16px;
  color: #c0cedf;
  margin: 0 0 32px;
  letter-spacing: 0.5px;
}
.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
.btn-ghost {
  background: rgba(255, 255, 255, 0.1) !important;
  border-color: rgba(255, 255, 255, 0.3) !important;
  color: #fff !important;
}
.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.2) !important;
}

.hero-badge {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 24px 32px;
  text-align: center;
  backdrop-filter: blur(8px);
  min-width: 110px;
}
.badge-num {
  display: block;
  font-size: 36px;
  font-weight: 800;
  color: #409eff;
}
.badge-text {
  font-size: 13px;
  color: #c0cedf;
}

/* 产品/新闻滑块 */
.slide-product {
  background: rgba(10, 22, 40, 0.3);
}
.slide-news {
  background: rgba(10, 22, 40, 0.3);
}

.slide-clickable {
  cursor: pointer;
}
.slide-clickable:hover .slide-title {
  color: #409eff;
}

.slide-tag {
  display: inline-block;
  background: #409eff;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 20px;
  margin-bottom: 20px;
  letter-spacing: 1px;
}
.slide-title {
  font-size: 40px;
  font-weight: 800;
  color: #fff;
  margin: 0 0 16px;
  transition: color 0.2s;
  line-height: 1.3;
  max-width: 700px;
}
.slide-desc {
  font-size: 15px;
  color: #c0cedf;
  margin: 0 0 24px;
  line-height: 1.8;
  max-width: 600px;
}
.cat-tag {
  background: rgba(64, 158, 255, 0.15) !important;
  border-color: rgba(64, 158, 255, 0.4) !important;
  color: #409eff !important;
  margin-bottom: 24px;
}
.slide-action {
  margin-top: 8px;
}
.news-slide-date {
  font-size: 13px;
  color: #8a9bb0;
  display: block;
  margin-bottom: 10px;
}
.slide-placeholder {
  text-align: center;
  color: #8a9bb0;
  font-size: 18px;
  padding: 40px;
}

/* ===== 通用区块 ===== */
.section {
  padding: 80px 20px;
  /* 淡蓝雾面背景，与 Hero 深蓝和主营产品区形成光-暗周期 */
  background: #eef4ff;
}
.section-dark {
  /* 深蓝渐变与 Hero 形成封闭环 */
  background: linear-gradient(160deg, #0c1c35 0%, #193364 55%, #0e2444 100%);
}
.section-inner {
  max-width: 1200px;
  margin: 0 auto;
}
.section-header {
  text-align: center;
  margin-bottom: 52px;
}
.section-title {
  font-size: 32px;
  font-weight: 800;
  color: #1a2a3a;
  margin: 0 0 10px;
}
.section-title.light {
  color: #fff;
}
.section-sub {
  font-size: 15px;
  color: #7a8a9a;
  margin: 0;
}
.section-sub.light {
  color: #c0cedf;
}

/* ===== 核心优势 ===== */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}
.feature-card {
  background: #fff;
  border-radius: 16px;
  padding: 36px 28px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(64, 126, 235, 0.08);
  transition:
    transform 0.25s,
    box-shadow 0.25s;
  /* 边框饹蓝石调，与 section 背景影和 */
  border: 1px solid rgba(64, 158, 255, 0.15);
}
.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
}
.feature-icon-wrap {
  width: 72px;
  height: 72px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  /* 统一使用半透明蓝色背景，与主题色协调 */
  background: linear-gradient(135deg, rgba(64, 158, 255, 0.15), rgba(0, 104, 214, 0.1));
  border: 1px solid rgba(64, 158, 255, 0.2);
}
.feature-icon {
  font-size: 34px;
}
.feature-card h3 {
  font-size: 17px;
  font-weight: 700;
  color: #1a2a3a;
  margin: 0 0 10px;
}
.feature-card p {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.7;
}

/* ===== 主营产品 ===== */
.product-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}
.product-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 36px 28px;
  cursor: pointer;
  transition: all 0.25s;
  position: relative;
  overflow: hidden;
}
.product-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #409eff, #0068d6);
  transform: scaleX(0);
  transition: transform 0.3s;
}
.product-card:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(64, 158, 255, 0.4);
  transform: translateY(-6px);
}
.product-card:hover::before {
  transform: scaleX(1);
}
.product-icon {
  font-size: 44px;
  margin-bottom: 16px;
}
.product-card h3 {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 10px;
}
.product-card p {
  font-size: 13px;
  color: #8a9bb0;
  line-height: 1.7;
  margin: 0 0 16px;
}
.product-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 16px;
}
.p-tag {
  background: rgba(64, 158, 255, 0.12) !important;
  border-color: rgba(64, 158, 255, 0.25) !important;
  color: #7ec8ff !important;
  font-size: 11px !important;
}
.product-arrow {
  font-size: 13px;
  color: #409eff;
  font-weight: 500;
  transition: letter-spacing 0.2s;
}
.product-card:hover .product-arrow {
  letter-spacing: 1px;
}
</style>
