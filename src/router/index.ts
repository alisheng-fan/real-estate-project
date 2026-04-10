import { createWebHistory, createRouter } from 'vue-router'
import { useTokenStore } from '@/store/myToken'


import fdc_index from './fdc_index';
import ht_index from './ht_index';
import { ElMessage } from 'element-plus';
const router = createRouter({
    history: createWebHistory('/realestateview'),//使router路径前加上项目名称 加上后二次刷新会空白页
    // history: createWebHistory(''),//使router路径前加上项目名称
    routes: [
        {
            path: "/login",
            name: 'login',
            component: () => import("@/views/login/login.vue")
        },
        {
            path: "/menu",
            name: 'menu',
            component: () => import("@/views/main/menu.vue"),
        },
        {
            path: "/home",
            name: 'home',
            component: () => import("@/views/main/Home.vue"),
            children: [

            ]
        },
        {
            path: '/:XXX(.*)*',
            name: 'ErrorPage',
            component: () => import("@/views/ErrorPage.vue")
        },
        ...fdc_index,//业务路由
        ...ht_index,//后台路由
    ],
});

router.beforeEach((to, from, next) => {
    const exceptionList = ["todolist", "login", "embeddedpage", "embeddedpage_child"];
    const store = useTokenStore();
    let isException = false;
    for (let i = 0; i < exceptionList.length; i++) {
        if (to.name === exceptionList[i]) {
            isException = true;
            next();
        }
    }
    if (!store.token) {
        if (!isException) ElMessage.warning("请先登录系统！");
        next("/login");
    }
    // // 有 token 但无当前用户时（如首次持久化 currentUser 前的刷新）静默拉取一次
    // if (!store.currentUser && !isException) {
    //     import('@/store/api/login-api').then(({ reqMe }) => {
    //         reqMe().then((meRes) => {
    //             if (meRes?.data?.code === 200 && meRes.data.data) {
    //                 const u = meRes.data.data;
    //                 store.setCurrentUser({
    //                     userId: u.userId,
    //                     username: u.username,
    //                     nickName: u.nickName,
    //                     deptId: u.deptId,
    //                     roles: Array.isArray(u.roles) ? u.roles : undefined,
    //                     permissions: Array.isArray(u.permissions) ? u.permissions : undefined,
    //                 });
    //             }
    //         }).catch(() => {});
    //     });
    // }
    next();

    // if (to.matched.some(r => r.meta?.requireAuth)) {
    //   const store = useTokenStore();
    //   if (!store.token) {
    //     next({ name: "login", query: { redirect: to.fullPath } })
    //     return
    //   }
    // }
    // next()
})

export default router;