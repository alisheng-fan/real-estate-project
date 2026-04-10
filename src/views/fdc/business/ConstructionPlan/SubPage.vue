<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore();
import { Document, Folder, FolderOpened } from '@element-plus/icons-vue'
import { loadComponent } from '@/utils/loadComponent';
import { reqGetMenuListForParentId } from "@/store/api/system-api";

onMounted(async () => {
    const res = await reqGetMenuListForParentId("91?isClude=0");
    if (res.data && res.data.code === 200) {
        let items = res.data.data || []
        let itemMap = [];
        let thisTreeData = [];
        items.forEach(item => {
            itemMap[item.menuId] = {
                ...item,
                label: item.menuName,
                id: item.menuId,
                component: item.component,
                children: []
            }
        })

        //遍历json数组将其转换成树
        items.forEach(item => {
            const node = itemMap[item.menuId];
            if (item.parentId === 91) {
                //根节点直接加入
                thisTreeData.push(node);
            } else {
                //子节点加入父节点children中
                if (itemMap[item.parentId]) {
                    itemMap[item.parentId].children.push(node);
                }
            }
        })

        treeData.value = thisTreeData;
        tabList.value.push(thisTreeData[0]);//默认加载第一个tab
        activeTab.value = thisTreeData[0]["id"];
    }

    await nextTick();
})

const treeData = ref([
    // { label: '业务信息（申报）', id: 1, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/BusinessInfo.vue' },
    // { label: '项目基本信息', id: 2, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/ProjectInfo.vue' },
    // { label: '建设方案信息', id: 3, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/PlanInfo.vue' },
    // { label: '楼栋信息', id: 4, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/BuildingInfo.vue' },
    // { label: '配套信息', id: 5, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/SupportingInfo.vue' },
    // { label: '分期信息', id: 6, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/StageInfo.vue' },
    // { label: '上传证件', id: 7, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/UploadCert.vue' },
    // { label: '生成建设方案文件', id: 8, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/GenerateFile.vue' },
    // { label: '提交', id: 9, component: '@/views/fdc/business/ConstructionPlan/BasicInformation/Submit.vue' },
])

const defaultProps = ref({
    children: 'children',
    label: 'label',
})

// Tab页相关状态
const activeTab = ref(null) // 当前激活的Tab
const tabList = ref([])   // Tab页列表

//节点点击，只有子节点
const getNodeClick = (object, attribute, target) => {
    if (object.children.length == 0) {
        handleNodeClick(object);
    }
}

// 点击树形节点处理逻辑
const handleNodeClick = (data) => {
    // 1. 检查该节点对应的Tab是否已存在
    const existTab = tabList.value.find(tab => tab.id === data.id)

    if (existTab) {
        // 存在则切换到该Tab
        activeTab.value = data.id
    } else {
        // 不存在则创建新Tab
        tabList.value.push({
            id: data.id,
            label: data.label,
            component: data.component
        })
        activeTab.value = data.id
    }
}

// 关闭Tab页处理逻辑
const handleTabRemove = (tabId) => {
    // 1. 找到要关闭的Tab索引
    const tabIndex = tabList.value.findIndex(tab => tab.id === tabId)

    // 2. 删除该Tab
    tabList.value.splice(tabIndex, 1)

    // 3. 如果关闭的是当前激活的Tab，切换到最后一个/第一个Tab
    if (activeTab.value === tabId) {
        if (tabList.value.length > 0) {
            // 切换到前一个Tab（如果存在），否则切换到第一个
            activeTab.value = tabList.value[Math.max(tabIndex - 1, 0)].id
        } else {
            activeTab.value = ''
        }
    }
}

// Tab切换事件（可选，可用于额外逻辑）
const handleTabChange = (tabId) => {
    activeTab.value = tabId
}
</script>
<template>
    <el-container style="height:100vh">
        <el-splitter>
            <el-splitter-panel size="320px" height="100%">
                <el-tree :data="treeData" node-key="id" :default-expanded-keys="[]" :default-checked-keys="[]"
                    :props="defaultProps" highlight-current @node-click="getNodeClick" :current-node-key="activeTab"
                    class="thisTree">
                    <template #default="{ node, data }">
                        <el-icon>
                            <FolderOpened v-if="data.children && node.expanded"></FolderOpened>
                            <Folder v-else-if="data.children && !node.expanded"></Folder>
                            <Document v-else></Document>
                        </el-icon>
                        <span style="margin-left: 5px;">{{ node.label }}</span>
                    </template>
                </el-tree>
            </el-splitter-panel>
            <el-splitter-panel>
                <el-main style="height:100%">
                    <el-tabs v-model="activeTab" type="card" closable @tab-remove="handleTabRemove"
                        @tab-change="handleTabChange">
                        <el-tab-pane v-for="item in tabList" :key="item.id" :label="item.label" :name="item.id"
                            :closable="item.label != '业务信息'">
                            <!-- 使用动态组件渲染对应内容 -->
                            <component :is="loadComponent(item.component)" />
                        </el-tab-pane>
                    </el-tabs>
                </el-main>
            </el-splitter-panel>
        </el-splitter>
    </el-container>
</template>
<style scoped lang="scss"></style>