// 业务系统路由配置（开发管理平台）
export default [
  {
    path: "/fdc",
    name: 'fdc',
    children: [
      {
        path: 'home',
        name: 'fdchome',
        component: () => import("@/views/fdc/main/Home.vue"),
        children: [

        ],
      },
      {
        path: 'QYZZSBSubpage',
        name: 'QYZZSBSubPage',//企业资质申报 业务界面
        component: () => import("@/views/fdc/business/CompanyQualApply/SubPage.vue"),
        children: [

        ],
      },
      {
        path: 'JSFAGLSubpage',
        name: 'JSFAGLSubPage',//建设方案管理 业务界面
        component: () => import("@/views/fdc/business/ConstructionPlan/SubPage.vue"),
        children: [

        ],
      },
      {
        path: '/:XXX(.*)*',
        name: 'ErrorPage',
        component: () => import("@/views/ErrorPage.vue"),
      },
    ],
  },
]