<template>
  <el-table
    :data="tableData"
    border
    style="width: 100%"
    v-loading="loadingTool"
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
          v-model="searchToolData"
          placeholder="输入搜索内容"
          @keyup.enter="handleSearch"
          @clear="getMcpServerList"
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
    layout="total, prev, pager, next,sizes"
    :total="totalNumber"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</template>

<script setup lang="ts">
import { ref } from "vue";
import { FormType } from "@/type/index";
import { Search } from "@element-plus/icons-vue";
import {
  getMcpServerListApi,
  getMcpServerInfoApi,
  enableMcpServerApi,
  disableMcpServerApi,
  deleteMcpServerApi,
} from "@/api/index";
import { ElMessage, ElMessageBox } from "element-plus";
import { FormatDate } from "@/utils/tool";
const emit = defineEmits(["edit-tool"]);
const loadingTool = ref(false);
const tableData = ref([]);
const searchToolData = ref(""); //搜索
const page_num = ref(1);
const page_size = ref(10);
const totalNumber = ref(0); //总数据

const handleSearch = () => {
  if (!searchToolData.value.trim()) {
    ElMessage.warning("请输入搜索内容");
    return;
  }
  getMcpServerList();
};
// 获取工具列表
const getMcpServerList = async () => {
  try {
    loadingTool.value = true;
    const params = {
      page_num: page_num.value,
      page_size: page_size.value,
      query: searchToolData.value,
    };
    const mcpServerList = await getMcpServerListApi(params);
    if (mcpServerList) {
      const { items, total } = mcpServerList;
      totalNumber.value = total;
      tableData.value = items;
      loadingTool.value = false;
    } else {
      loadingTool.value = false;
    }
  } catch (error) {
    loadingTool.value = false;
  }
};
// 编辑
const handleEdit = async (row: FormType) => {
  // 获取最新数据
  try {
    const mcpServerInfo = await getMcpServerInfoApi({ mcp_server_id: row.id });
    emit("edit-tool", mcpServerInfo);
  } catch (error) {}
};

// 上架/下架
const handleStatus = async row => {
  if (row.enabled) {
    // 执行下架操作
    ElMessageBox.confirm("要下架该智能体嘛?", {
      confirmButtonText: "确认",
      cancelButtonText: "取消",
      type: "warning",
    }).then(async () => {
      try {
        await disableMcpServerApi({ mcp_server_id: row.id });
        ElMessage({
          type: "success",
          message: "下架成功！",
        });
        getMcpServerList();
      } catch (error) {}
    });
  } else {
    // 执行上架操作
    try {
      await enableMcpServerApi({ mcp_server_id: row.id });
      ElMessage({
        type: "success",
        message: "上架成功！",
      });
      getMcpServerList();
    } catch (error) {}
  }
};

// 删除
const handleDelete = async row => {
  ElMessageBox.confirm("要删除该工具嘛?", {
    confirmButtonText: "确认",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async () => {
    try {
      const { id } = row;
      await deleteMcpServerApi({ mcp_server_id: id });
      ElMessage.success({
        message: "删除成功！",
      });
      getMcpServerList();
    } catch (error) {}
  });
};

// 暴露方法给父组件
defineExpose({
  getMcpServerList,
});
const handleSizeChange = (size: number) => {
  page_size.value = size;
  getMcpServerList();
};

const handleCurrentChange = (page: number) => {
  page_num.value = page;
  getMcpServerList();
};
</script>

<style lang="scss" scoped>
:deep(.el-input__inner::placeholder) {
  font-size: 12px;
}
</style>
