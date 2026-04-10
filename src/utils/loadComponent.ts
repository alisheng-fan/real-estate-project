//将数据库里的组件路径转换成前端能识别的形式

import { defineAsyncComponent, h } from "vue"
const modules = import.meta.glob('../views/**/*.vue')
import ErrorPage from '@/views/ErrorPage.vue';

export const loadComponent = (componentPath) => {
    if (componentPath == undefined || componentPath == '' || componentPath == null || componentPath == 'null') {
        componentPath = ErrorPage;
    } else {
        componentPath = componentPath.toString().replace('@/views', '../views');
    }

    if (!modules[componentPath]) {
        return () => h(ErrorPage, { componentPath: componentPath })
    }

    return defineAsyncComponent({
        loader: modules[componentPath],
        errorComponent: ErrorPage,
        delay: 200,
        timeout: 10000
    })
}