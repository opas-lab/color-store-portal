import { defineStore } from 'pinia'

const menuStore = defineStore('menu', {
  state: () => ({
    menuList: [],
    isActive: false
  }),
  actions: {
    setMenuList(menuList) {
      this.menuList = menuList
    },
    clearMenuList() {
      this.menuList = []
    },
    changeIsActive() {
      this.isActive = !this.isActive
    }
  }
})
export default menuStore
