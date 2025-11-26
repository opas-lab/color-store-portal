<template>
  <el-dialog
    :model-value="props.isShow"
    title="编辑智能体"
    width="60%"
    style="margin: auto; margin-top: 8vh"
    :close-on-click-modal="false"
    @close="closeDialog"
  >
    <el-form
      class="custom-form"
      ref="ruleFormRef"
      :model="agentForm"
      :rules="rules"
      label-width="120px"
      label-position="right"
      v-loading="agentFormLoading"
    >
      <el-form-item label="名称：" prop="name">
        <el-input v-model="agentForm.name" placeholder="请输入名称" />
      </el-form-item>
      <el-form-item label="描述：" prop="description">
        <el-input v-model="agentForm.description" placeholder="请输入描述" />
      </el-form-item>
      <el-form-item label="URL：" prop="url">
        <el-input v-model="agentForm.url" placeholder="请输入URL" />
      </el-form-item>
      <el-form-item label="版本号：" prop="server_version">
        <el-input
          v-model="agentForm.server_version"
          placeholder="请输入版本号"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
        <el-button
          type="primary"
          @click="submitForm(ruleFormRef)"
          :disabled="agentFormLoading"
        >
          提交
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { FormType } from "@/type/index";
import { reactive, ref, watch } from "vue";
import { updateAgentApi } from "@/api/index";
import { ElMessage } from "element-plus";

const props = defineProps({
  isShow: {
    type: Boolean,
    default: false,
  },
  updateFormData: {
    type: Object,
    default: () => {},
  },
});

const agentFormLoading = ref(true);
const emit = defineEmits(["update_data", "update:isShow"]);
import type { FormInstance, FormRules } from "element-plus";

watch(
  () => props.updateFormData,
  newVal => {
    Object.assign(agentForm, newVal);
    agentFormLoading.value = false;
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
});
const initialForm = {
  id: null,
  name: "",
  url: "",
  server_version: "",
  description: "",
};
const agentForm = reactive<FormType>({ ...initialForm });

const ruleFormRef = ref<FormInstance>();

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      try {
        if (agentFormLoading.value) return;
        agentFormLoading.value = true;
        const { name, description, url, server_version, id } = agentForm;
        const params = {
          name,
          description,
          url,
          server_version,
        };
        const _params = new URLSearchParams();
        Object.keys(params).forEach(key => {
          _params.append(key, params[key]);
        });
        const _res = await updateAgentApi({ agent_id: id, params });
        if (_res || _res.id) {
          ElMessage.success({
            message: "更新成功!",
            type: "success",
          });
          // 重新加载数据
          emit("update_data", { ref: "agentRefs" });
          closeDialog();
        }
        agentFormLoading.value = false;
      } catch (error) {
        agentFormLoading.value = false;
      }
    } else {
      console.log("error submit!", fields);
    }
  });
};

// 关闭弹框
const closeDialog = () => {
  Object.assign(agentForm, initialForm);
  emit("update:isShow", false);
};
</script>

<style lang="scss" scoped>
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
    width: 60%;
  }
  .upload-form-item {
    width: 100%;
    .upload-demo {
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
</style>
