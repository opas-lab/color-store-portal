<template>
  <div class="header">
    <!-- 隐藏折叠icon -->
    <!-- <span class="leftIcon" @click="showIcon">
      <img v-if="isAactive" class="packup" src="@/assets/svg/expand.svg" alt="" />
      <img v-else class="packup" src="@/assets/svg/collapse.svg" alt="" />
    </span> -->

    <div class="header-top">
      <div class="header-menu">
        <div class="title">OPPO</div>
        <div>开发者平台</div>
        <div>管理中心首页</div>
        <div>产品</div>
      </div>
      <div class="right">
        <el-dropdown placement="bottom">
          <div class="user">
            <img class="head" src="@/assets/images/user.png" alt="" srcset="" />
            <span class="username">
              {{ userInfo.account }}
            </span>
            <img src="@/assets/svg/down.svg" alt="" />
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
    <!-- <Breadcrumb /> -->
  </div>
</template>

<script setup lang="ts">
import { userStore } from "@/pinia";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
// const router = useRouter();
const userInfo = userStore();
// const setMenu = userMenu();

// const isAactive = ref(true);

// const showIcon = () => {
//   isAactive.value = !isAactive.value;
//   setMenu.changeisAactive();
// };
const logout = () => {
  ElMessage.warning("功能暂未开发！");
};
</script>

<style lang="scss">
.header {
  display: flex;
  align-items: center;
  flex-direction: column;
  background-color: #f1f1f1;

  .leftIcon {
    padding-left: 25px;

    .packup {
      cursor: pointer;
      width: 21px;
      height: 22px;
    }
  }

  .content {
    flex: 16;

    .search {
      cursor: pointer;
      float: right;
      margin-right: 40px;
      width: 20px;
      height: 20px;
    }

    .message {
      cursor: pointer;
      float: right;
      width: 22px;
      height: 22px;
    }
  }

  .right {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-right: 20px;

    .user {
      display: flex;
      justify-content: center;
      align-items: center;

      .head {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        margin-right: 10px;
      }

      .username {
        margin-right: 5px;
        color: #fff;
      }
    }
  }
}

:focus-visible {
  outline: none !important;
}

.header-top {
  background-color: #000;
  color: #fff;
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-menu {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-left: 20px;

  > div {
    font-size: 13px;
  }

  .title {
    font-size: 18px;
  }
}

.breadcrumb {
  margin-bottom: 5px;
  margin-left: 20px;

  .title {
    font-weight: 700;
  }
}
</style>
