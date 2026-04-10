import { defineStore } from "pinia";

export interface CurrentUser {
  userId: number;
  username?: string;
  nickName?: string;
  deptId?: number;
  roles?: string[];
  permissions?: string[];
}

export const useTokenStore = defineStore('myToken', {
  state: () => ({
    token: '' as string,
    htTabIndex: '' as string,//后台当前tab页
    htMenuList: [] as any[],//后台管理左侧列表
    /** 当前登录用户（来自 GET /auth/me），用于业务页默认申请人/用户ID */
    currentUser: null as CurrentUser | null,
    fdcTabIndexObject: null as object,//房地产业务左侧选中节点
    fdcTreeList: [],//房地产业务左侧树菜单
  }),
  actions: {
    setHtMenuList(list: any[]) {
      this.htMenuList = list;
    },
    setCurrentUser(user: CurrentUser | null) {
      this.currentUser = user;
    },
    clearCurrentUser() {
      this.currentUser = null;
    },
  },
  persist: {
    storage: localStorage,
    pick: ['token', 'currentUser'],
  },
});