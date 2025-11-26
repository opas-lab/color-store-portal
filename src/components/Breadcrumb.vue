<template>
  <el-breadcrumb :separator-icon="ArrowRight">
    <el-breadcrumb-item :to="{ path: '/' }">生态服务</el-breadcrumb-item>
    <el-breadcrumb-item :to="{ path: '/' }">智能体服务</el-breadcrumb-item>
    <el-breadcrumb-item>智能体服务平台</el-breadcrumb-item>
  </el-breadcrumb>
</template>
<script setup lang="ts">
import { ArrowRight } from "@element-plus/icons-vue";
</script>

<style lang="scss" scoped>
:deep(.el-breadcrumb__item) {
  .el-breadcrumb__inner a:hover,
  .el-breadcrumb__inner.is-link:hover {
    color: #000;
    cursor: pointer;
  }
  .el-breadcrumb__separator {
    color: #000;
  }
}
</style>
