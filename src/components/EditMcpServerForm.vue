<template>
  <el-dialog
    :model-value="props.isShowMcpServer"
    title="编辑工具"
    width="60%"
    style="margin: auto; margin-top: 8vh"
    @close="closeDialog"
    :close-on-click-modal="false"
  >
    <el-form
      class="custom-form"
      ref="ruleFormRef"
      :model="toolForm"
      :rules="toolFormRules"
      label-width="120px"
      label-position="right"
      v-loading="formLoading"
    >
      <el-form-item label="名称：" prop="name">
        <el-input v-model="toolForm.name" placeholder="请输入名称" />
      </el-form-item>
      <el-form-item label="描述：" prop="description">
        <el-input v-model="toolForm.description" placeholder="请输入描述" />
      </el-form-item>
      <el-form-item label="URL：" prop="url">
        <el-input v-model="toolForm.url" placeholder="请输入URL" />
      </el-form-item>
      <el-form-item label="版本号：" prop="server_version">
        <el-input
          v-model="toolForm.server_version"
          placeholder="请输入版本号"
        />
      </el-form-item>
      <el-row>
        <el-col :span="12">
          <el-form-item label="Schema：" prop="schema" class="upload-form-item">
            <el-upload
              class="upload-demo"
              :limit="1"
              :file-list="toolForm.schema || []"
              drag
              action=""
              accept=".json"
              :auto-upload="false"
              :on-change="
                (file, fileList) => handleChangeUpload(file, fileList, 'schema')
              "
              :on-remove="
                (file, removeFiles) => handleRemove(file, removeFiles, 'schema')
              "
              :on-exceed="files => handleExceed(files, 'schema')"
            >
              <el-icon class="el-icon--upload"><Plus /></el-icon>
              <div class="el-upload__text">
                <div>点击或拖拽文件到此处上传</div>
                <div class="upload-tip">只支持json格式</div>
              </div>
              <template #file="{ file }">
                <div class="item-info" @click="handleFileClick(file)">
                  <a class="item-name">
                    <el-icon><Document /></el-icon>
                    <span>{{ file.name }}</span>
                  </a>
                </div>
                <label class="item-status-check">
                  <el-icon><CircleCheck /></el-icon>
                </label>
                <el-icon
                  class="item-status-close"
                  @click.stop="file => handleRemoveFile(file, 'schema')"
                  ><Close
                /></el-icon>
              </template>
            </el-upload>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item
            label="端侧APK："
            prop="apk_file"
            class="upload-form-item"
          >
            <el-upload
              class="upload-demo"
              :file-list="toolForm.apk_file"
              drag
              accept=".apk"
              :limit="1"
              :auto-upload="false"
              action=""
              :on-change="
                (file, fileList) =>
                  handleChangeUpload(file, fileList, 'apk_file')
              "
              :on-exceed="files => handleExceed(files, 'apk_file')"
              :on-remove="
                (file, removeFiles) =>
                  handleRemove(file, removeFiles, 'apk_file')
              "
            >
              <el-icon class="el-icon--upload"><Plus /></el-icon>
              <div class="el-upload__text">
                <div>点击或拖拽文件到此处上传</div>
                <div class="upload-tip">只支持apk格式</div>
              </div>
              <template #file="{ file }">
                <div class="item-info">
                  <a class="item-name">
                    <el-icon><Document /></el-icon>
                    <span>{{ file.name }}</span>
                  </a>
                </div>
                <label class="item-status-check">
                  <el-icon><CircleCheck /></el-icon>
                </label>
                <el-icon
                  class="item-status-close"
                  @click.stop="file => handleRemoveFile(file, 'apk_file')"
                  ><Close
                /></el-icon>
              </template>
            </el-upload>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
        <el-button
          type="primary"
          @click="submitForm(ruleFormRef)"
          :disabled="formLoading"
        >
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { computed, reactive, ref, watch } from "vue";
import { FormType } from "@/type/index";
import { ElMessage } from "element-plus";
import { ToFormData, IsArray } from "@/utils/tool";
import { updateMcpServerApi } from "@/api/index";
const props = defineProps({
  isShowMcpServer: {
    type: Boolean,
    default: false,
  },
  updateFormData: {
    type: Object,
    default: () => {},
  },
});
const formLoading = ref(true);
const emit = defineEmits(["update_mcpdata", "update:isShowMcpServer"]);
import type { FormInstance, FormRules } from "element-plus";

watch(
  () => props.updateFormData,
  newVal => {
    newVal.schema = IsArray(newVal?.schema) ? [newVal?.schema] : [];
    newVal.apk_file = IsArray(newVal?.apk_file) ? [newVal?.apk_file] : [];
    Object.assign(toolForm, newVal);
    toolForm.schema = checkLen(newVal?.name, newVal?.schema);
    console.log(toolForm, "---toolForm");
    formLoading.value = false;
  }
);
const checkLen = (fileName: string, schema: any) => {
  const isHasVal = IsArray(schema) && schema.length;
  let file: any = [];
  if (isHasVal) {
    file.push({ name: `${fileName}.json`, raw: JSON.stringify(schema[0]) });
  }
  return file;
};
const schemaLen = computed(() => toolForm?.schema?.length);
const apkFileLen = computed(() => toolForm?.apk_file?.length);
// 校验
const toolFormRules = reactive<FormRules<FormType>>({
  name: [{ required: true, message: "请输入名称", trigger: "blur" }],
  url: [
    {
      required: true,
      message: "请输入URL",
      trigger: "blur",
    },
  ],
  description: [{ required: true, message: "请输入描述", trigger: "blur" }],
  server_version: [
    { required: true, message: "请输入版本号", trigger: "blur" },
  ],
});
const initialForm = {
  name: "",
  url: "",
  server_version: "",
  description: "",
  schema: [],
  apk_file: [],
};
const toolForm = reactive<FormType>({ ...initialForm });

// 转成File格式数据
const changeFile = (val, fileName) => {
  const _fileObj = val[0];
  const blob = new Blob([_fileObj?.raw]);
  return new File([blob], _fileObj.name, { type: "application/json" });
};
const ruleFormRef = ref<FormInstance>();
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      try {
        if (formLoading.value) return;
        formLoading.value = true;
        const { description, name, url, server_version, schema, apk_file, id } =
          toolForm;
        const newData: FormType = {
          description,
          name,
          url,
          server_version,
        };
        const hasSchema = schema?.length > 0;
        const hasApk = apk_file?.length > 0;
        if (url.startsWith("device://")) {
          if (!hasSchema || !hasApk) {
            ElMessage.warning({
              message: "端侧工具需要同时上传Schema和端侧APK文件!",
              type: "warning",
            });
            formLoading.value = false;
            return;
          }
        }
        // 可选字段处理
        if (hasSchema) {
          newData.schema = changeFile(schema, "schema.json");
        }
        if (hasApk) {
          newData.apk_file = changeFile(apk_file, "apk_file.apk");
        }
        const newFormData = ToFormData(newData);
        const res = await updateMcpServerApi({
          params: newFormData,
          mcp_server_id: id,
        });
        if (res && res.id) {
          ElMessage.success({
            message: "更新成功!",
            type: "success",
          });
          emit("update_mcpdata", { ref: "toolRefs" });

          closeDialog();
        }
        formLoading.value = false;
      } catch (error) {
        formLoading.value = false;
      }
    } else {
      console.log("error submit!", fields);
    }
  });
};

// 关闭弹框
const closeDialog = () => {
  Object.assign(toolForm, initialForm);
  emit("update:isShowMcpServer", false);
};
//文件上传
const handleChangeUpload = (file, fileList, type: string) => {
  toolForm[type] = fileList;
};
const handleExceed = (files, type) => {
  toolForm[type] = [files[0]];
};

// 移除文件
const handleRemove = (file, removeFiles, type) => {
  toolForm[type] = removeFiles;
};

// 点击下载Schema文件
const handleFileClick = file => {
  const blob = new Blob([file.raw], { type: "application/json" });
  // 创建下载链接
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name; // 设置下载文件名
  // 5. 触发下载
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 100);
};
const handleRemoveFile = (file, type) => {
  toolForm[type] = [];
};
</script>

<style lang="scss" scoped>
// .create-from {
.form-title {
  color: #000;
  font-size: 14px;
  font-weight: 600;
  border-left: 4px solid #007bff;
  padding-left: 12px;
  margin: 20px 5px 15px;
}
.custom-form {
  width: 100%;
  .el-form-item {
    margin-bottom: 20px;
    width: 64%;
  }
  .upload-form-item {
    width: 100%;
    .upload-demo {
      width: 80%;
      .upload-tip {
        font-size: 12px;
        color: #a8abb2;
      }
      :deep(.el-upload-dragger) {
        padding: 25px 10px;
        .el-icon--upload {
          font-size: 40px;
        }
      }
    }
    :deep(.el-upload-list) {
      .el-upload-list__item {
        background-color: #f5f7fa;
      }
    }
    .item-info {
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      width: calc(100% - 30px);
      margin-left: 4px;
      cursor: pointer;
      .item-name {
        display: inline-flex;
        align-items: center;
        padding: 0 4px;
        text-align: center;
      }
      .el-icon {
        color: #909399;
        margin-right: 6px;
      }
    }
    .item-status-check {
      color: #67c23a;
      position: absolute;
      right: 5px;
      top: 2px;
    }
    .item-status-close {
      color: var(--el-text-color-regular);
      cursor: pointer;
      display: none;
      opacity: 0.75;
      position: absolute;
      right: 5px;
      top: 50%;
      transform: translateY(-50%);
      transition: opacity var(--el-transition-duration);
    }

    .el-upload-list__item:focus .item-status-check,
    .el-upload-list__item:hover .item-status-check {
      display: none;
      opacity: 0;
    }
    .el-upload-list__item:hover .item-status-close {
      display: inline-flex;
    }
    .el-upload-list__item .item-status-close {
      opacity: 1;
    }
  }

  :deep(.el-input__wrapper) {
  }
  :deep(.el-input__inner::placeholder) {
    font-size: 12px;
  }
}
</style>
