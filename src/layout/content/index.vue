<template>
  <Breadcrumb />
  <router-view />
</template>

<script setup>
import { useRouter } from "vue-router";
import Breadcrumb from "@/components/Breadcrumb.vue";
const router = useRouter();
</script>
<style lang="scss" scoped>
.breadcrumb {
  margin-bottom: 10px;
  .title {
    font-weight: 700;
  }
}
</style>
