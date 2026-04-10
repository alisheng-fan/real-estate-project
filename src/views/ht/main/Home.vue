<script setup lang="ts">
import LeftMenu from '@/views/ht/main/LeftMenu.vue'
import Header from '@/views/ht/main/Header.vue'
import { nextTick, onMounted, ref, watch } from 'vue'
import { useTokenStore } from "@/store/myToken";
import { useRouter, useRoute, RouterView } from 'vue-router';
import { reqGetMenuListForParentId } from "@/store/api/system-api";
const store = useTokenStore();

import { loadComponent } from '@/utils/loadComponent';

// 当后端 GET /menu/list 返回空或失败时使用的默认系统管理菜单（与 tabsList path 一致）
// const DEFAULT_SYSTEM_MENU = [
//     {
//         menuid: 'system',
//         menuname: '系统管理',
//         child: [
//             { menuid: 'sys-user', menuname: '用户管理', url: '/ht/user' },
//             { menuid: 'sys-org', menuname: '组织管理', url: '/ht/organization' },
//             { menuid: 'sys-role', menuname: '角色管理', url: '/ht/role' },
//             { menuid: 'sys-menu', menuname: '菜单管理', url: '/ht/menu' },
//             { menuid: 'sys-log', menuname: '操作日志', url: '/ht/oper-log' },
//             { menuid: 'sys-dict-type', menuname: '字典类型', url: '/ht/dict-type' },
//             { menuid: 'sys-dict-data', menuname: '字典数据', url: '/ht/dict-data' },
//         ],
//     },
// ];
const random = ref(Math.random());
onMounted(async () => {
    await nextTick();
    const res = await reqGetMenuListForParentId("1?isClude=1");//获取系统管理菜单
    if (res.data && res.data.code === 200) {
        let items = res.data.data || []
        let itemMap = [];
        let treeData = [];
        items.forEach(item => {
            itemMap[item.menuId] = {
                ...item,
                menuname: item.menuName,
                menuid: item.menuId,
                child: []
            }
        })

        items.forEach(item => {
            item.menuid = item.menuId;
            item.title = item.menuName;
            item.component = item.component;
        })

        //遍历json数组将其转换成树
        items.forEach(item => {
            const node = itemMap[item.menuId];
            if (item.parentId === 0 || item.parentId === null) {
                //根节点直接加入
                treeData.push(node);
            } else {
                //子节点加入父节点children中
                if (itemMap[item.parentId]) {
                    itemMap[item.parentId].child.push(node);
                }
            }
        })

        tabsList.value = items;
        store.setHtMenuList(treeData)
    }

    random.value = Math.random();//menuList变化刷新leftmenu组件

    //监听左侧树菜单变化（等待初始化完成后再监听）
    watch(() => store.htTabIndex, (newValue) => {
        if (newValue != '') {
            activeTab.value = newValue;
            openOrSwitchTab(activeTab.value)
        }
    })
})

const activeTab = ref('sys-firstpage')//默认展示首页

// 标签页数据
const tabs = ref([
    { menuid: 'sys-firstpage', title: '首页', component: "@/views/ht/FirstPage.vue" }
])

const tabsList = ref([
    // { menuid: 'sys-user', title: '用户管理',  component: '@/views/ht/system/user.vue' },
    // { menuid: 'sys-org', title: '组织管理',  component: '@/views/ht/system/organization.vue' },
    // { menuid: 'sys-role', title: '角色管理',  component: '@/views/ht/system/role.vue' },
    // { menuid: 'sys-menu', title: '菜单管理', component: '@/views/ht/system/menu.vue' },
    // { menuid: 'sys-log', title: '操作日志',  component: '@/views/ht/system/operLog.vue' },
    // { menuid: 'sys-dict-type', title: '字典类型',  component: '@/views/ht/system/dictType.vue' },
    // { menuid: 'sys-dict-data', title: '字典数据',  component: '@/views/ht/system/dictData.vue' },
])

// 打开或切换标签页
const openOrSwitchTab = (menuIndex) => {
    const existingTab = tabs.value.find(tab => tab.menuid === menuIndex)
    if (existingTab) {
        // 已存在，直接激活
        activeTab.value = menuIndex
    } else {
        // 不存在，新建标签页
        const thismenu = tabsList.value.find(item => item.menuid === menuIndex);
        if (thismenu) {
            const newTab = {
                menuid: menuIndex,
                title: thismenu.title,
                component: thismenu.component
            }
            tabs.value.push(newTab)
            activeTab.value = menuIndex
        }
    }
}

// 关闭标签页
const handleTabRemove = (targetId) => {
    // 如果关闭的是当前激活的标签页，需要确定下一个激活的标签页
    let newActiveTab = activeTab.value
    const targetIndex = tabs.value.findIndex(tab => tab.menuid === targetId)

    if (targetId === activeTab.value) {
        // 关闭的是当前激活的页签，取前一个或后一个
        if (targetIndex > 0) {
            newActiveTab = tabs.value[targetIndex - 1].menuid
        } else if (tabs.value.length > 1) {
            newActiveTab = tabs.value[1].menuid
        } else {
            newActiveTab = '' // 没有标签页时清空
        }
    }

    store.htTabIndex = newActiveTab;//重置左侧树菜单高亮

    // 移除目标标签页
    tabs.value = tabs.value.filter(tab => tab.menuid !== targetId)

    // 更新激活的标签页
    activeTab.value = newActiveTab
}

// 点击标签页时，同步左侧菜单高亮
const handleTabClick = (tabPane) => {
    store.htTabIndex = tabPane.paneName
    // 如果需要在点击标签页时也触发其他逻辑，可在此添加
}

</script>
<template>
    <el-container style="height:100vh;display: flex;flex-direction: column;">
        <el-header>
            <Header></Header>
        </el-header>
        <el-container style="height:calc(100vh - 70px)">
            <el-splitter>
                <el-splitter-panel size="320px" height="100%">
                    <LeftMenu :key="random"></LeftMenu>
                </el-splitter-panel>
                <el-splitter-panel> <el-main style="height:100%">
                        <el-tabs v-model="activeTab" type="card" closable @tab-remove="handleTabRemove"
                            @tab-click="handleTabClick">
                            <el-tab-pane v-for="item in tabs" :key="item.menuid" :label="item.title" :name="item.menuid"
                                :closable="item.title != '首页'">
                                <!-- 使用动态组件渲染对应内容 -->
                                <component :is="loadComponent(item.component)" />
                            </el-tab-pane>
                        </el-tabs>
                    </el-main></el-splitter-panel>
            </el-splitter>
        </el-container>
    </el-container>
</template>
<style scoped lang="scss">
.el-header {
    height: 70px;
    padding: 0;
}

.el-tabs {
    height: 100%;

    .el-tab-pane {
        height: 100%;
    }
}
</style>
