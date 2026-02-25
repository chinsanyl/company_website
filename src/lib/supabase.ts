import { createClient } from '@supabase/supabase-js'

// 从环境变量读取 Supabase 连接信息
// 部署时在 .env 文件中填写实际值
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Supabase 环境变量未配置，请检查 .env 文件')
}

// 创建并导出 Supabase 客户端单例
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
