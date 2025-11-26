<!-- eslint-disable vue/no-v-for-template-key -->
<template>
  <el-menu
    class="el-menu-vertical-demo"
    background-color="#292f3a"
    active-text-color="#fff"
    text-color="#a2a2a8"
    :default-active="route.path"
    :collapse="setUserMenu.isAactive"
    :collapse-transition="true"
    :router="true"
  >
    <div class="logo">
      <span v-if="!setUserMenu.isAactive">测试测试测试测试</span>
    </div>
    <!-- <div class="logo" :class="{ smallLogin: setUserMenu.isAactive }">
      <span>测试测试测试测试</span>
    </div> -->
    <template v-for="menu in menuList" :key="menu.menuId">
      <template v-if="menu.children">
        <el-sub-menu :index="menu.url" :key="menu.menuId">
          <template #title>
            <el-icon>
              <component :is="menu.icon" />
            </el-icon>
            <span>{{ menu.name }}</span>
          </template>
          <el-menu-item
            v-for="item in menu.children"
            :index="item.url"
            :key="item.menuId"
          >
            {{ item.name }} {{ item.url }}
          </el-menu-item>
        </el-sub-menu>
      </template>
      <template v-else>
        <el-menu-item :index="menu.url">
          <el-icon>
            <component :is="menu.icon" />
          </el-icon>
          <template #title>{{ menu.name }}</template>
        </el-menu-item>
      </template>
    </template>
  </el-menu>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { menuStore } from "@/pinia";
const route = useRoute();
const menuList = ref();
const setUserMenu = menuStore();
const _menuList = [
  {
    url: "/home",
    name: "首页",
    menuId: "1",
    icon: "HomeFilled",
  },
];
onMounted(() => {
  if (setUserMenu.$state.menuList && setUserMenu.$state.menuList.length) {
    menuList.value = setUserMenu.$state.menuList;
  } else {
    setTimeout(() => {
      menuList.value = _menuList;
    }, 600);
    setUserMenu.setMenuList(_menuList);
  }
});
</script>

<style lang="scss" scoped>
.logo {
  // width: 210px;
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0px 25px;
  box-sizing: border-box;
  background: #292f3a;
  color: #b2b2b2;
  img {
    width: 50px;
    height: 50%;
    margin-right: 20px;
  }
  span {
    flex: 1;
    color: #fff;
    height: 50px;
    line-height: 60px;
  }
}
.smallLogin {
  width: 63px;
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0px 15px;
  box-sizing: border-box;
  span {
    display: none;
  }
}
</style>
