<template>
  <div class="product-mgmt">
    <!-- 顶部工具栏 -->
    <el-card class="toolbar-card">
      <div class="toolbar">
        <el-input
          v-model="searchKey"
          placeholder="搜索产品名称"
          clearable
          style="width: 260px"
          prefix-icon="Search"
        />
        <div class="toolbar-right">
          <el-select v-model="filterCategory" placeholder="全部分类" clearable style="width: 160px">
            <el-option label="工业显示屏" value="display" />
            <el-option label="控制器/IO模块" value="controller" />
            <el-option label="工业网关" value="gateway" />
            <el-option label="技术方案" value="solution" />
          </el-select>
          <el-button type="primary" @click="openAddDialog">
            <el-icon><Plus /></el-icon> 新增产品
          </el-button>
        </div>
      </div>
    </el-card>

    <!-- 产品列表表格 -->
    <el-card style="margin-top: 16px">
      <el-table :data="filteredProducts" v-loading="loading" stripe>
        <el-table-column label="产品名称" prop="name" min-width="180" />
        <el-table-column label="分类" prop="category" width="100">
          <template #default="{ row }">
            <el-tag size="small">{{ categoryLabel(row.category) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="描述" prop="description" min-width="200" show-overflow-tooltip />
        <el-table-column label="附件" width="100">
          <template #default="{ row }">
            <el-icon v-if="row.file_path" color="#67c23a"><DocumentChecked /></el-icon>
            <el-icon v-else color="#ccc"><Document /></el-icon>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" @click="downloadFile(row)" :disabled="!row.file_path">
              下载
            </el-button>
            <el-button text type="warning" @click="openEditDialog(row)">编辑</el-button>
            <el-popconfirm title="确认删除该产品？" @confirm="deleteProduct(row)">
              <template #reference>
                <el-button text type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑产品' : '新增产品'" width="560px">
      <el-form :model="form" :rules="rules" ref="formRef" label-position="top">
        <el-form-item label="产品名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入产品名称" />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-select v-model="form.category" style="width: 100%">
            <el-option label="工业显示屏" value="display" />
            <el-option label="控制器/IO模块" value="controller" />
            <el-option label="工业网关" value="gateway" />
            <el-option label="技术方案" value="solution" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="产品资料（PDF/图片/视频等）">
          <el-upload
            drag
            :auto-upload="false"
            :on-change="handleFileChange"
            :limit="1"
            :file-list="fileList"
          >
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">拖拽文件到此处，或 <em>点击选择文件</em></div>
            <template #tip>
              <div class="el-upload__tip">支持 PDF、图片、视频等各类文件</div>
            </template>
          </el-upload>
          <div v-if="form.file_path && !selectedFile" class="existing-file">
            当前文件：{{ form.file_path.split("/").pop() }}
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitForm">
          {{ isEdit ? "保存修改" : "确认新增" }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from "vue";
import { supabase } from "@/lib/supabase";
import { ElMessage, type FormInstance, type FormRules, type UploadFile } from "element-plus";

interface Product {
  id?: string;
  name: string;
  category: string;
  description: string;
  file_path: string;
  cover_url: string;
}

const products = ref<Product[]>([]);
const loading = ref(false);
const searchKey = ref("");
const filterCategory = ref("");

// 前端筛选（名称 + 分类）
const filteredProducts = computed(() =>
  products.value.filter((p) => {
    const matchName = p.name.includes(searchKey.value);
    const matchCat = !filterCategory.value || p.category === filterCategory.value;
    return matchName && matchCat;
  }),
);

const categoryLabel = (cat: string) =>
  ({
    display: "工业显示屏",
    controller: "控制器/IO模块",
    gateway: "工业网关",
    solution: "技术方案",
  })[cat] ?? cat;

// 弹窗相关
const dialogVisible = ref(false);
const isEdit = ref(false);
const submitting = ref(false);
const formRef = ref<FormInstance>();
const selectedFile = ref<File | null>(null);
const fileList = ref<UploadFile[]>([]);

const form = reactive<Product>({
  name: "",
  category: "",
  description: "",
  file_path: "",
  cover_url: "",
});

const rules: FormRules = {
  name: [{ required: true, message: "请输入产品名称", trigger: "blur" }],
  category: [{ required: true, message: "请选择分类", trigger: "change" }],
};

// 加载产品列表
const loadProducts = async () => {
  loading.value = true;
  const { data } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  products.value = data ?? [];
  loading.value = false;
};

// 打开新增弹窗
const openAddDialog = () => {
  isEdit.value = false;
  Object.assign(form, {
    id: undefined,
    name: "",
    category: "",
    description: "",
    file_path: "",
    cover_url: "",
  });
  selectedFile.value = null;
  fileList.value = [];
  dialogVisible.value = true;
};

// 打开编辑弹窗
const openEditDialog = (row: Product) => {
  isEdit.value = true;
  Object.assign(form, { ...row });
  selectedFile.value = null;
  fileList.value = [];
  dialogVisible.value = true;
};

// 选择文件回调
const handleFileChange = (file: UploadFile) => {
  selectedFile.value = file.raw ?? null;
};

// 上传文件到 Supabase Storage 并返回路径
const uploadToStorage = async (file: File): Promise<string> => {
  const ext = file.name.split(".").pop();
  const path = `products/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from("products").upload(path, file);
  if (error) throw new Error("文件上传失败：" + error.message);
  return path;
};

// 提交表单（新增或编辑）
const submitForm = async () => {
  if (!formRef.value) return;
  await formRef.value.validate(async (valid) => {
    if (!valid) return;
    submitting.value = true;
    try {
      let filePath = form.file_path;

      // 如果选择了新文件，先上传
      if (selectedFile.value) {
        filePath = await uploadToStorage(selectedFile.value);
      }

      const payload = {
        name: form.name,
        category: form.category,
        description: form.description,
        file_path: filePath,
        cover_url: form.cover_url,
      };

      if (isEdit.value && form.id) {
        const { error } = await supabase.from("products").update(payload).eq("id", form.id);
        if (error) throw error;
        ElMessage.success("修改成功");
      } else {
        const { error } = await supabase.from("products").insert(payload);
        if (error) throw error;
        ElMessage.success("新增成功");
      }

      dialogVisible.value = false;
      await loadProducts();
    } catch (e) {
      ElMessage.error(e instanceof Error ? e.message : "操作失败");
    } finally {
      submitting.value = false;
    }
  });
};

// 删除产品（同时删除 Storage 中的文件）
const deleteProduct = async (row: Product) => {
  try {
    if (row.file_path) {
      await supabase.storage.from("products").remove([row.file_path]);
    }
    const { error } = await supabase.from("products").delete().eq("id", row.id);
    if (error) throw error;
    ElMessage.success("删除成功");
    await loadProducts();
  } catch (e) {
    ElMessage.error(e instanceof Error ? e.message : "删除失败");
  }
};

// 下载文件
const downloadFile = (row: Product) => {
  const { data } = supabase.storage.from("products").getPublicUrl(row.file_path);
  window.open(data.publicUrl, "_blank");
};

onMounted(loadProducts);
</script>

<style scoped>
.product-mgmt {
  padding: 4px;
}
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.toolbar-right {
  display: flex;
  gap: 10px;
  align-items: center;
}
.existing-file {
  margin-top: 8px;
  font-size: 13px;
  color: #666;
}
</style>
