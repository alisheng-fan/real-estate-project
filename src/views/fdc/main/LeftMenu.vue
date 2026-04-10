<script setup lang="ts">
import { ref, onMounted, watch, nextTick, reactive } from 'vue';
import { useTokenStore } from '@/store/myToken'
import { Document, Folder, FolderOpened } from '@element-plus/icons-vue'
import { reqGetMenuListForParentId } from "@/store/api/system-api";
const store = useTokenStore()

onMounted(async () => {
    await nextTick();
    const res = await reqGetMenuListForParentId("17?isClude=1");//获取房地产开发管理平台菜单
    if (res.data && res.data.code === 200) {
        let items = res.data.data || []
        let itemMap = [];
        let treeData = [];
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
            if (item.menuId === 17 || item.parentId === null) {
                //根节点直接加入
                treeData.push(node);
            } else {
                //子节点加入父节点children中
                if (itemMap[item.parentId]) {
                    itemMap[item.parentId].children.push(node);
                }
            }
        })

        menuTreeData.value = treeData;
        store.fdcTreeList = treeData;
    }
})

const menuTreeData = ref([
    // {
    //     id: '1',
    //     label: '房地产开发管理平台',
    //     children: [
    //         {
    //             id: Math.random(),
    //             label: '我的业务',
    //             children: [
    //                 {
    //                     id: Math.random(),
    //                     label: '资质业务'
    //                 }, {
    //                     id: Math.random(),
    //                     label: '建设方案业务'
    //                 }
    //             ]
    //         },
    //         {
    //             id: Math.random(),
    //             label: '第一步：企业资质信息维护'
    //         },
    //         {
    //             id: Math.random(),
    //             label: '第二步：企业资质申报',
    //             children: [
    //                 {
    //                     id: Math.random(),
    //                     label: '一级资质核定初审（含延续）',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '申请',
    //                         component: '@/views/fdc/business/CompanyQualApply/Level1QualApprove/Apply.vue'
    //                     }, {
    //                         id: Math.random(),
    //                         label: '补正',
    //                         component: ''
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                         component: ''
    //                     }
    //                     ]
    //                 }, {
    //                     id: Math.random(),
    //                     label: '一级资质变更初审',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '申请',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '补正',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                     }
    //                     ]
    //                 }, {
    //                     id: Math.random(),
    //                     label: '二级资质核定（含延续）',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '申请',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '补正',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                     }
    //                     ]
    //                 }, {
    //                     id: Math.random(),
    //                     label: '二级资质变更',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '申请',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '补正',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                     }
    //                     ]
    //                 }, {
    //                     id: Math.random(),
    //                     label: '告知承诺核定',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '申请',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '补正',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                     }
    //                     ]
    //                 },
    //             ]
    //         },
    //         {
    //             id: Math.random(),
    //             label: '建设方案管理',
    //             children: [
    //                 {
    //                     id: Math.random(),
    //                     label: '居住项目建设方案申报',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '申报',
    //                         component: '@/views/fdc/business/ConstructionPlan/Apply/Apply.vue'
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                         component: ''
    //                     }
    //                     ]
    //                 }, {
    //                     id: Math.random(),
    //                     label: '居住项目建设方案备案',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '备案',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                     }
    //                     ]
    //                 }, {
    //                     id: Math.random(),
    //                     label: '居住项目建设方案公示',
    //                     children: [{
    //                         id: Math.random(),
    //                         label: '公示',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '查询',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '建设方案维护',
    //                     }, {
    //                         id: Math.random(),
    //                         label: '建设方案查询',
    //                     },
    //                     ]
    //                 }
    //             ]
    //         },
    //     ]
    // },
])//菜单树


const defaultProps = ref({
    children: 'children',
    label: 'label',
})

//节点点击，只有子节点
const getNodeClick = (object, attribute, target) => {
    if (object.children.length == 0) {
        store.fdcTabIndexObject = object;
    }
}
</script>
<template>
    <el-tree :data="menuTreeData" node-key="id" :default-expanded-keys="[17]" :default-checked-keys="[]"
        :props="defaultProps" highlight-current class="thisTree" @node-click="getNodeClick">
        <template #default="{ node, data }">
            <el-icon>
                <FolderOpened v-if="data.children && node.expanded"></FolderOpened>
                <Folder v-else-if="data.children && !node.expanded"></Folder>
                <Document v-else></Document>
            </el-icon>
            <span style="margin-left: 5px;">{{ node.label }}</span>
        </template>
    </el-tree>
</template>
<style scoped lang="scss"></style>