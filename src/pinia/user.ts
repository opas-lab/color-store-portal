import { defineStore } from 'pinia'
const userStore = defineStore('user', {
  state: () => ({
    userInfo: {},
    account: '张三'
  }),
  actions: {
    getUserInfo(info) {
      this.userInfo = info
    },
  }
})
export default userStore