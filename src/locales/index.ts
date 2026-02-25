import { createI18n } from "vue-i18n";
import zh from "./zh";
import en from "./en";

// 读取本地存储的语言偏好，默认中文
const savedLocale = localStorage.getItem("xijing_locale") || "zh";

export const i18n = createI18n({
  legacy: false, // 使用 Composition API 模式
  locale: savedLocale,
  fallbackLocale: "zh",
  messages: { zh, en },
});

export default i18n;
