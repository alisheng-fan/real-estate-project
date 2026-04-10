//后台系统路由配置
export default [
  {
    path: "/ht",
    name: 'ht',
    children: [
      {
        path: 'home',
        name: 'hthome',
        component: () => import("@/views/ht/main/Home.vue"),
        children: [
          {
            path: '/ht/firstpage',//绝对路径
            name: 'htfirstpage',
            component: () => import("@/views/ht/FirstPage.vue"),
          },
          {
            path: '/ht/user',//绝对路径
            name: 'htuser',
            component: () => import("@/views/ht/system/user.vue"),
          },
          {
            path: '/ht/organization',//绝对路径
            name: 'htorganization',
            component: () => import("@/views/ht/system/organization.vue"),
          },
          {
            path: '/ht/role',
            name: 'htrole',
            component: () => import("@/views/ht/system/role.vue"),
          },
          {
            path: '/ht/menu',
            name: 'htmenu',
            component: () => import("@/views/ht/system/menu.vue"),
          },
          {
            path: '/ht/oper-log',
            name: 'htoperlog',
            component: () => import("@/views/ht/system/operLog.vue"),
          },
          {
            path: '/ht/dict-type',
            name: 'htdicttype',
            component: () => import("@/views/ht/system/dictType.vue"),
          },
          {
            path: '/ht/dict-data',
            name: 'htdictdata',
            component: () => import("@/views/ht/system/dictData.vue"),
          },
        ]
      },
      {
        path: '/:XXX(.*)*',
        name: 'ErrorPage',
        component: () => import("@/views/ErrorPage.vue")
      },
    ]
  },
]