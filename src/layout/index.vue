<template>
  <div class="common-layout">
    <el-container>
      <!-- 暂时隐藏左侧Menu -->
      <!-- <el-aside width="200">
        <Menu></Menu>
      </el-aside> -->
      <el-container>
        <el-header>
          <Header></Header>
        </el-header>
        <el-main>
          <Content></Content>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import Menu from "./menu/index.vue";
import Header from "./header/index.vue";
import Content from "./content/index.vue";
</script>

<style lang="scss" scoped>
.common-layout {
  height: 100%;
  .el-header {
    padding: 0 !important;
  }
}
</style>
