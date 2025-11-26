<template>
  <div class="main-content">
    <el-tabs type="border-card" v-model="activeTab" @tab-change="changeTab">
      <el-tab-pane name="agent" label="智能体">
        <Agent ref="agentRefs" @edit-agent="handleEditAgent" />
      </el-tab-pane>
      <el-tab-pane name="tool" label="工具">
        <Tool ref="toolRefs" @edit-tool="handleEditTool" />
      </el-tab-pane>
    </el-tabs>
    <el-button
      class="create-btn"
      type="primary"
      :icon="Plus"
      @click="createAppBtn"
      >创建应用</el-button
    >
  </div>
  <!-- 创建应用 -->
  <CreateForm
    ref="createFormRefs"
    v-model:dialogFormVisible="isShowCreateForm"
    :createFormData="createFormData"
    @updateForm="handleUpdateList"
  />
  <EditAgentForm
    v-model:isShow="isShowUpdateAgentForm"
    :updateFormData="updateAgentData"
    @update_data="handleUpdateList"
  />
  <EditMcpServerForm
    v-model:isShowMcpServer="isShowUpdateServerForm"
    :updateFormData="updateMcpServerData"
    @update_mcpdata="handleUpdateList"
  />
</template>
<script setup lang="ts">
import { Plus } from "@element-plus/icons-vue";
import { FormType } from "@/type/index";
import Agent from "@/components/Agent.vue";
import Tool from "@/components/Tool.vue";
import CreateForm from "@/components/CreateForm.vue";
import EditAgentForm from "@/components/EditAgentForm.vue";
import EditMcpServerForm from "@/components/EditMcpServerForm.vue";
import { ref, onMounted, watch } from "vue";
const activeTab = ref("agent"); //tab栏

const agentRefs = ref(); //agent组件实例
const toolRefs = ref(); //tool组件实例

const changeTab = (tabName: string) => {
  activeTab.value = tabName;
  if (tabName == "tool") {
    toolRefs.value.getMcpServerList();
  } else {
    agentRefs.value.getAgentList();
  }
};
const isShowCreateForm = ref(false); //创建表单显隐
const isShowUpdateAgentForm = ref(false); //更新Agent表单显隐
const isShowUpdateServerForm = ref(false); //更新MCP服务器表单显隐
const createFormData = ref({}); //创建表单数据
const updateAgentData = ref<FormType>();
const updateMcpServerData = ref<FormType>();
// 创建应用
const createAppBtn = () => {
  createFormData.value = {
    type: activeTab.value,
  };
  isShowCreateForm.value = true;
};

// 刷新列表
const handleUpdateList = ({ ref }) => {
  switch (ref) {
    case "agentRefs":
      agentRefs.value.getAgentList();
      break;
    case "toolRefs":
      toolRefs.value.getMcpServerList();
      break;
  }
};

// 编辑智能体
const handleEditAgent = (row: FormType) => {
  updateAgentData.value = row;
  isShowUpdateAgentForm.value = true;
};

// 编辑MCP server
const handleEditTool = (row: FormType) => {
  updateMcpServerData.value = row;
  isShowUpdateServerForm.value = true;
};

onMounted(() => {
  // 获取agent列表
  agentRefs.value?.getAgentList();
  toolRefs.value?.getMcpServerList();
});
</script>
<style lang="scss">
.el-tabs--border-card > .el-tabs__header {
  background-color: transparent;
}

.el-tabs__nav {
  background-color: #f5f7fa;
}

.main-content {
  position: relative;

  .create-btn {
    position: absolute;
    top: 5px;
    right: 16px;
  }
}
</style>
