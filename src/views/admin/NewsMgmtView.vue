<template>
  <div class="news-mgmt">
    <!-- 工具栏 -->
    <el-card class="toolbar-card">
      <div class="toolbar">
        <el-input
          v-model="searchKey"
          placeholder="搜索新闻标题"
          clearable
          style="width: 260px"
          prefix-icon="Search"
        />
        <el-button type="primary" @click="openAddDialog">
          <el-icon><Plus /></el-icon> 新增新闻
        </el-button>
      </div>
    </el-card>

    <!-- 新闻列表 -->
    <el-card style="margin-top: 16px">
      <el-table :data="filteredNews" v-loading="loading" stripe>
        <el-table-column label="标题" prop="title" min-width="240" show-overflow-tooltip />
        <el-table-column label="发布时间" prop="published_at" width="160">
          <template #default="{ row }">{{ formatDate(row.published_at) }}</template>
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" @click="openEditDialog(row)">编辑</el-button>
            <el-popconfirm title="确认删除该新闻？" @confirm="deleteNews(row.id)">
              <template #reference>
                <el-button text type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑新闻' : '新增新闻'"
      width="800px"
      top="5vh"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-position="top">
        <el-form-item label="新闻标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入新闻标题" />
        </el-form-item>
        <el-form-item label="发布时间">
          <el-date-picker
            v-model="form.published_at"
            type="datetime"
            placeholder="选择发布时间"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="内容（Markdown 编辑）" prop="content">
          <!-- Markdown 编辑器 -->
          <MdEditor
            v-model="form.content"
            style="width: 100%; height: 400px"
            :toolbars="toolbars"
            language="zh-CN"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitForm">
          {{ isEdit ? "保存修改" : "发布新闻" }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from "vue";
import { MdEditor, type ToolbarNames } from "md-editor-v3";
import "md-editor-v3/lib/style.css";
import { supabase } from "@/lib/supabase";
import { ElMessage, type FormInstance, type FormRules } from "element-plus";

// Markdown 工具栏配置（常用功能）
const toolbars: ToolbarNames[] = [
  "bold",
  "underline",
  "italic",
  "-",
  "title",
  "strikeThrough",
  "sub",
  "sup",
  "quote",
  "unorderedList",
  "orderedList",
  "-",
  "codeRow",
  "code",
  "link",
  "image",
  "table",
  "-",
  "fullscreen",
  "preview",
];

interface NewsItem {
  id?: string;
  title: string;
  content: string;
  published_at: string | Date;
}

const newsList = ref<NewsItem[]>([]);
const loading = ref(false);
const searchKey = ref("");

const filteredNews = computed(() =>
  newsList.value.filter((n) => n.title.includes(searchKey.value)),
);

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

// 弹窗相关
const dialogVisible = ref(false);
const isEdit = ref(false);
const submitting = ref(false);
const formRef = ref<FormInstance>();

const form = reactive<NewsItem>({ title: "", content: "", published_at: new Date() });

const rules: FormRules = {
  title: [{ required: true, message: "请输入新闻标题", trigger: "blur" }],
  content: [{ required: true, message: "请填写新闻内容", trigger: "blur" }],
};

const loadNews = async () => {
  loading.value = true;
  const { data } = await supabase
    .from("news")
    .select("*")
    .order("published_at", { ascending: false });
  newsList.value = data ?? [];
  loading.value = false;
};

const openAddDialog = () => {
  isEdit.value = false;
  Object.assign(form, { id: undefined, title: "", content: "", published_at: new Date() });
  dialogVisible.value = true;
};

const openEditDialog = (row: NewsItem) => {
  isEdit.value = true;
  Object.assign(form, { ...row });
  dialogVisible.value = true;
};

const submitForm = async () => {
  if (!formRef.value) return;
  await formRef.value.validate(async (valid) => {
    if (!valid) return;
    submitting.value = true;
    try {
      const payload = {
        title: form.title,
        content: form.content,
        published_at:
          form.published_at instanceof Date ? form.published_at.toISOString() : form.published_at,
      };
      if (isEdit.value && form.id) {
        const { error } = await supabase.from("news").update(payload).eq("id", form.id);
        if (error) throw error;
        ElMessage.success("修改成功");
      } else {
        const { error } = await supabase.from("news").insert(payload);
        if (error) throw error;
        ElMessage.success("发布成功");
      }
      dialogVisible.value = false;
      await loadNews();
    } catch (e) {
      ElMessage.error(e instanceof Error ? e.message : "操作失败");
    } finally {
      submitting.value = false;
    }
  });
};

const deleteNews = async (id: string) => {
  const { error } = await supabase.from("news").delete().eq("id", id);
  if (error) {
    ElMessage.error("删除失败");
  } else {
    ElMessage.success("删除成功");
    await loadNews();
  }
};

onMounted(loadNews);
</script>

<style scoped>
.news-mgmt {
  padding: 4px;
}
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
