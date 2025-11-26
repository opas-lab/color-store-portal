<template>
  <el-dialog
    :model-value="props.dialogFormVisible"
    :title="`创建${createType === 'agent' ? '智能体' : '工具'}`"
    width="60%"
    style="margin: auto; margin-top: 8vh"
    :close-on-click-modal="false"
    @close="closeDialog"
  >
    <el-form
      class="custom-form"
      ref="ruleFormRef"
      :model="currentForm"
      :rules="rules"
      label-width="120px"
      label-position="right"
      v-loading="isSchemaLoading || isApkLoading"
    >
      <el-form-item label="类型：" prop="createType">
        <el-radio-group v-model="createType">
          <el-radio value="agent">智能体</el-radio>
          <el-radio value="tool">工具</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="名称：" prop="name">
        <el-input v-model="currentForm.name" placeholder="请输入名称" />
      </el-form-item>
      <el-form-item label="描述：" prop="description">
        <el-input v-model="currentForm.description" placeholder="请输入描述" />
      </el-form-item>
      <el-form-item label="URL：" prop="url">
        <el-input v-model="currentForm.url" placeholder="请输入URL" />
      </el-form-item>
      <el-form-item label="版本号：" prop="server_version">
        <el-input
          v-model="currentForm.server_version"
          placeholder="请输入版本号"
        />
      </el-form-item>
      <transition name="el-zoom-in-top">
        <el-row v-if="createType == 'tool'">
          <el-col :span="12">
            <el-form-item
              label="Schema："
              prop="schema"
              class="upload-form-item"
            >
              <el-upload
                ref="schemaUpload"
                class="upload-demo"
                :file-list="currentForm.schema"
                :limit="1"
                drag
                accept=".json"
                action=""
                :auto-upload="false"
                :on-change="
                  (file, fileList) => handleUploadFile(file, fileList, 'schema')
                "
                :on-remove="
                  (file, removeFiles) =>
                    handleRemove(file, removeFiles, 'schema')
                "
                :on-exceed="files => handleExceed(files, 'schema')"
              >
                <el-icon class="el-icon--upload"><Plus /></el-icon>
                <div class="el-upload__text">
                  <div>点击或拖拽文件到此处上传</div>
                  <div class="upload-tip">
                    只支持json格式
                    <!-- 只支持pdf、png、jpg格式，大小不超过100MB -->
                  </div>
                </div>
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
                ref="apkUpload"
                class="upload-demo"
                :file-list="currentForm.apk_file"
                drag
                :limit="1"
                accept=".apk"
                action=""
                :auto-upload="false"
                :on-remove="
                  (file, removeFiles) =>
                    handleRemove(file, removeFiles, 'apk_file')
                "
                :on-change="
                  (file, fileList) =>
                    handleUploadFile(file, fileList, 'apk_file')
                "
                :on-exceed="files => handleExceed(files, 'apk_file')"
              >
                <el-icon class="el-icon--upload"><Plus /></el-icon>
                <div class="el-upload__text">
                  <div>点击或拖拽文件到此处上传</div>
                  <div class="upload-tip">
                    <!-- 只支持pdf、png、jpg格式，大小不超过100MB -->
                    只支持apk格式
                  </div>
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </transition>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
        <!-- :loading="isSchemaLoading || isApkLoading" -->
        <el-button
          type="primary"
          @click="submitForm(ruleFormRef)"
          :disabled="isSchemaLoading || isApkLoading"
        >
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { FormType } from "@/type/index";
import { reactive, ref, watch, computed } from "vue";
import { addAgentApi, addMcpServerApi } from "@/api/index";
import { ToFormData, ToUrlEncoded, changeFile } from "@/utils/tool";
import { ElMessage } from "element-plus";
const props = defineProps({
  dialogFormVisible: {
    type: Boolean,
    default: false,
  },
  createFormData: {
    type: Object,
    default: () => {},
  },
});
const emit = defineEmits(["update:dialogFormVisible", "updateForm"]);
import type {
  FormInstance,
  FormRules,
  UploadProps,
  UploadFile,
  UploadFiles,
} from "element-plus";

const createType = ref<"agent" | "tool">("agent");
watch(
  () => props.createFormData,
  newVal => {
    createType.value = newVal.type;
  }
);

// 校验
const rules = reactive<FormRules<FormType>>({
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

const ruleFormRef = ref<FormInstance>();

// 创建两个独立的表单数据对象
const initialAgentForm = {
  name: "",
  url: "",
  server_version: "",
  description: "",
};
const initialToolForm = {
  name: "",
  url: "",
  server_version: "",
  description: "",
  schema: [],
  apk_file: [],
};
const agentForm = reactive<FormType>({ ...initialAgentForm });

const toolForm = reactive<FormType>({ ...initialToolForm });
// 动态切换当前表单数据
const currentForm = computed(() => {
  return createType.value === "agent" ? agentForm : toolForm;
});

const isSchemaLoading = ref(false);
const isApkLoading = ref(false);
const submitForm = async (formEl: FormInstance | undefined) => {
  if (isSchemaLoading.value || isApkLoading.value) return;
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      // 新增Agent
      if (createType.value === "agent") {
        try {
          isSchemaLoading.value = true;
          const _data = ToUrlEncoded(currentForm.value);
          const _res = await addAgentApi({ data: _data });
          if (_res && _res.id) {
            ElMessage.success({
              message: "创建智能体成功!",
            });
            emit("updateForm", { ref: "agentRefs" });
            // 关闭弹框 清空数据
            closeDialog();
          }
          isSchemaLoading.value = false;
        } catch (error) {
          isSchemaLoading.value = false;
        }
      } else {
        isApkLoading.value = true;
        handleAddMcpServer();
      }
    }
  });
};

const handleAddMcpServer = async () => {
  const { url, schema, apk_file, description, name, server_version } = toolForm;
  const newData: FormType = {
    description,
    name,
    url,
    server_version,
  };
  // url是以device://开头的（表示端侧工具）校验Schema、端侧APK必须同时存在
  const hasSchema = schema?.length > 0;
  const hasApk = apk_file?.length > 0;
  if (url.startsWith("device://")) {
    if (!hasSchema || !hasApk) {
      ElMessage.warning({
        message: "端侧工具需要同时上传Schema和端侧APK文件!",
      });
      isSchemaLoading.value = false;
      isApkLoading.value = false;
      return;
    }
  }
  if (hasSchema) newData.schema = schema[0]?.raw;
  if (hasApk) newData.apk_file = apk_file[0]?.raw;
  const newFormData = ToFormData(newData);
  try {
    const _res = await addMcpServerApi(newFormData);
    if (_res && _res.id) {
      ElMessage.success({
        message: "创建工具成功!",
      });
      emit("updateForm", { ref: "toolRefs" });
      // 关闭弹框 清空数据
      closeDialog();
    }
    isApkLoading.value = false;
  } catch (error) {
    isApkLoading.value = false;
  }
};
// 关闭弹框
const closeDialog = () => {
  Object.assign(agentForm, initialAgentForm);
  Object.assign(toolForm, initialToolForm);
  // 文件清空
  emit("update:dialogFormVisible", false);
};

// 移除文件
const handleRemove = (file, removeFiles, type) => {
  currentForm.value[type] = removeFiles;
};
//文件上传
const handleUploadFile = (file, fileList, type) => {
  try {
    currentForm.value[type] = fileList;
  } catch (error) {}
};
// 文件限制上传1个
const handleExceed = (files, type) => {
  toolForm[type] = [files[0]];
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
  }

  :deep(.el-input__wrapper) {
  }
  :deep(.el-input__inner::placeholder) {
    font-size: 12px;
  }
}
:deep(.el-radio__input.is-disabled.is-checked .el-radio__inner) {
  background: var(--el-color-primary);
  border-color: var(--el-color-primary);
}
:deep(.el-radio__input.is-disabled.is-checked .el-radio__inner:after) {
  background-color: var(--el-color-white);
}

:deep(.el-upload-list) {
  .el-upload-list__item {
    background-color: #f5f7fa;
    .el-upload-list__item-status-label {
      display: inline-flex;
    }
  }
  .el-upload-list__item:focus .el-upload-list__item-status-label,
  .el-upload-list__item:hover .el-upload-list__item-status-label {
    display: none;
    opacity: 0;
  }
}
</style>
