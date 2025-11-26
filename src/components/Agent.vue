<template>
  <el-table
    :data="agentTableData"
    border
    style="width: 100%"
    v-loading="loadingAgent"
    max-height="460"
  >
    <el-table-column label="名称" prop="name" />
    <el-table-column label="最新版本" prop="server_version" />
    <el-table-column label="描述" prop="description" show-overflow-tooltip />
    <el-table-column label="更新时间" prop="update_time">
      <template #default="{ row }">
        {{ FormatDate(row.update_time) }}
      </template>
    </el-table-column>
    <el-table-column label="操作">
      <template #header>
        <el-input
          v-model="searchAgentData"
          placeholder="输入搜索内容"
          @keyup.enter="handleSearch"
          @clear="getAgentList"
          clearable
        >
          <template #suffix>
            <el-icon @click="handleSearch"><Search /></el-icon>
          </template>
        </el-input>
      </template>
      <template #default="{ row }">
        <el-button
          link
          :type="row.enabled ? 'danger' : 'primary'"
          size="small"
          @click="handleStatus(row)"
          >{{ row.enabled ? "下架" : "上架" }}</el-button
        >
        <el-button link type="primary" size="small" @click="handleEdit(row)"
          >编辑</el-button
        >
        <el-button link type="primary" size="small" @click="handleDelete(row)"
          >删除</el-button
        >
      </template>
    </el-table-column>
  </el-table>
  <el-pagination
    :current-page="page_num"
    :page-size="page_size"
    :page-sizes="[10, 20, 30, 40]"
    size="default"
    layout="total, prev, pager, next,sizes"
    :total="totalNumber"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</template>

<script setup lang="ts">
import { FormType } from "@/type/index";
import { ref } from "vue";
import { Search } from "@element-plus/icons-vue";
import {
  getAgentListApi,
  getAgentInfoApi,
  enableAgentApi,
  disableAgentApi,
  deleteAgentApi,
} from "@/api/index";
import { ElMessage, ElMessageBox } from "element-plus";
import { FormatDate } from "@/utils/tool";
const emit = defineEmits(["edit-agent"]);

const loadingAgent = ref(false);
const agentTableData = ref([]);
const searchAgentData = ref(""); //搜索
const page_num = ref(1);
const page_size = ref(10);
const totalNumber = ref(0); //总数据

// 查询
const handleSearch = () => {
  if (!searchAgentData.value.trim()) {
    ElMessage.warning("请输入搜索内容");
    return;
  }
  getAgentList();
};
// 获取工具列表
const getAgentList = async () => {
  try {
    loadingAgent.value = true;
    const params = {
      page_num: page_num.value,
      page_size: page_size.value,
      query: searchAgentData.value,
    };
    const agentList = await getAgentListApi(params);
    if (agentList) {
      const { items, total } = agentList;
      totalNumber.value = total;
      agentTableData.value = items;
      loadingAgent.value = false;
    } else {
      loadingAgent.value = false;
    }
  } catch (error) {
    loadingAgent.value = false;
  }
};

// 下架/上架
const handleStatus = async row => {
  if (row.enabled) {
    // 执行下架操作 disableAgentApi
    ElMessageBox.confirm("要下架该智能体嘛?", {
      confirmButtonText: "确认",
      cancelButtonText: "取消",
      type: "warning",
    }).then(async () => {
      try {
        await disableAgentApi({ agent_id: row.id });
        ElMessage.success({
          message: "下架成功！",
        });
        getAgentList();
      } catch (error) {}
    });
  } else {
    // 执行上架操作
    try {
      await enableAgentApi({ agent_id: row.id });
      ElMessage({
        type: "success",
        message: "上架成功！",
      });
      getAgentList();
    } catch (error) {}
  }
};

// 编辑
const handleEdit = async (row: FormType) => {
  // 获取最新数据
  try {
    const agentInfo = await getAgentInfoApi({ agent_id: row.id });
    emit("edit-agent", agentInfo);
  } catch (error) {}
  //
};

const handleDelete = async row => {
  ElMessageBox.confirm("要删除该智能体嘛?", {
    confirmButtonText: "确认",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async () => {
    try {
      const { id } = row;
      await deleteAgentApi({ agent_id: id });
      ElMessage.success({
        message: "删除成功！",
      });
      getAgentList();
    } catch (error) {}
  });
};

const handleSizeChange = (size: number) => {
  page_size.value = size;
  getAgentList();
};

const handleCurrentChange = (page: number) => {
  page_num.value = page;
  getAgentList();
};

// 暴露方法给父组件
defineExpose({
  getAgentList,
});
</script>

<style lang="scss" scoped>
:deep(.el-input__inner::placeholder) {
  font-size: 12px;
}
</style>
