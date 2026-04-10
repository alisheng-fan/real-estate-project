<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore();
import { Document, Folder, FolderOpened } from '@element-plus/icons-vue'
import { loadComponent } from '@/utils/loadComponent';
import { reqGetMenuListForParentId } from "@/store/api/system-api";

onMounted(async () => {
    const res = await reqGetMenuListForParentId("62?isClude=0");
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
            if (item.parentId === 62) {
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
        tabList.value.push(thisTreeData[0]);
        activeTab.value = thisTreeData[0]["id"];
    }

    await nextTick();
})

const treeData = ref([
    // { label: '业务信息', id: 1, component: '@/views/fdc/business/CompanyQualApply/BasicInformation/BusinessInfo.vue' },
    // { label: '企业基本信息', id: 2, component: '@/views/fdc/business/CompanyQualApply/BasicInformation/CompanyInfo.vue' },
    // {
    //     label: '企业关联关系',
    //     id: 3,
    //     children: [
    //         { label: '投资人/投资企业', id: 4, component: '@/views/fdc/business/CompanyQualApply/BasicInformation/EnterpriseRelation/InvestorEnterprise.vue' },
    //         { label: '子公司', id: 5, component: '@/views/fdc/business/CompanyQualApply/BasicInformation/EnterpriseRelation/Subsidiary.vue' }
    //     ]
    // },
    // { label: '企业财务状况(仅一级资质核定需要)', id: 6, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/FinanceStatus/FinanceStatus.vue" },
    // { label: '开发建设项目(仅一级资质核定需要)', id: 7, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/DevelopmentProject/DevelopmentProject.vue" },
    // { label: '开发经营情况(仅一级资质核定需要)', id: 8, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/OperationStatus/OperationStatus.vue" },
    // {
    //     label: '人员信息',
    //     id: 9,
    //     children: [
    //         { label: '法定代表人', id: 10, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/LegalRepresentative.vue" },
    //         { label: '总经理', id: 11, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/GeneralManager.vue" },
    //         { label: '财务负责人', id: 12, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/FinanceDirector.vue" },
    //         { label: '工程负责人', id: 13, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/EngineeringDirector.vue" },
    //         { label: '经营负责人', id: 14, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/OperationDirector.vue" },
    //         { label: '统计负责人', id: 15, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/StatisticsDirector.vue" },
    //         { label: '在册有职称专业人员', id: 16, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/RegisteredProfessional.vue" },
    //         { label: '有职称专业人员统计', id: 17, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/PersonnelInfo/ProfessionalStatistics.vue" },
    //     ]
    // },
    // { label: '收缴证件(总)', id: 18, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/CertificateCollection/CertificateCollection.vue" },
    // { label: '企业资质条件审查表', id: 19, component: "@/views/fdc/business/CompanyQualApply/BasicInformation/QualificationReview/QualificationReview.vue" },
    // { label: '房地产开发企业资质申报表', id: 20 },
    // { label: '更新资源信息', id: 21 },
    // { label: '附件打包下载', id: 22 },
    // { label: '提交', id: 23 }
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