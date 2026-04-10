<script setup lang="ts">
import { ref } from 'vue';
import { Search, Document, Folder, FolderOpened } from '@element-plus/icons-vue'
const treeData = [
    {
        label: '收缴证件汇总',
        id: 1,
        children: [
            { label: '企业基本信息', id: 2 },
            { label: '开发经营情况', id: 3 },
            { label: '开发企业财务状况', id: 4 },
            { label: '开发建设项目', id: 5 },
            {
                label: '企业关联关系',
                id: 6,
                children: [
                    { label: '投资人', id: 7 },
                    { label: '投资企业', id: 8 },
                    { label: '子公司', id: 9 }
                ]
            },
            {
                label: '企业人员信息',
                id: 10,
                children: [
                    { label: '法定代表人', id: 11 },
                    { label: '总经理', id: 12 },
                    { label: '财务负责人', id: 13 },
                    { label: '工程负责人', id: 14 },
                    { label: '经营负责人', id: 15 },
                    { label: '统计负责人', id: 16 },
                    { label: '在册有职称专业人员', id: 17 }
                ]
            }
        ]
    }
]

const defaultProps = ref({
    children: 'children',
    label: 'label',
})

const activeIndex = ref('' as any) // 当前选中

//节点点击，只有子节点
const getNodeClick = (object, attribute, target) => {
    if (!object.children) {

    }
}

const tableData = ref([])
const tableColumns = ref([{
    label: '选择',
    prop: '',
    width: '8%',
    fixed: true,
},
{
    label: '序号',
    prop: '',
    width: '8%',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
        if (column.label = this.label) {
            return index += (current.value - 1) * size.value + 1;
        }
    }
},
{
    label: '证件名称',
    prop: 'roleName',
    width: '20%'
},
{
    label: '收缴类型',
    prop: 'roleKey',
    width: '15%'
},
{
    label: '收发标记',
    prop: '',
    width: '15%'
}, {
    label: '页数',
    prop: '',
    width: '15%'
}, {
    label: '份数',
    prop: '',
    width: '15%'
}])
const current = ref(1)
const size = ref(10)
const total = ref(0)

const onCurrentChange = () => {

}

</script>
<template>

    <div style="height:calc(100vh - 85px);width:100%;overflow-y: auto;background-color: white;">
        <el-splitter>
            <el-splitter-panel size="15" height="100%"> <el-tree :data="treeData" node-key="id"
                    :default-expanded-keys="[]" :default-checked-keys="[]" :props="defaultProps" highlight-current
                    @node-click="getNodeClick" :current-node-key="activeIndex" class="thisTree">
                    <template #default="{ node, data }">
                        <el-icon>
                            <FolderOpened v-if="data.children && node.expanded"></FolderOpened>
                            <Folder v-else-if="data.children && !node.expanded"></Folder>
                            <Document v-else></Document>
                        </el-icon>
                        <span style="margin-left: 5px;">{{ node.label }}</span>
                    </template>
                </el-tree></el-splitter-panel>
            <el-splitter-panel size="40" height="100%">
                <div style="height:100%;width:100%;display: flex;flex-direction: column;">
                    <div style="flex: 1;width:100%;display: flex;flex-direction: column;">
                        <el-row>
                            <el-col :span="24"><el-button :icon="Search" type="info" @click="">筛选</el-button></el-col>
                        </el-row>
                        <div style="flex:1;width:100%">
                            <el-table class=" eltableStyle" :data="tableData">
                                <template v-for="column in tableColumns">
                                    <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
                                        :formatter="column.formatter" :fixed="column.fixed">
                                        <template #default="scope">
                                            <div v-if="column.label == '选择'">
                                                <el-radio :label="scope.row.roleId">{{ }}</el-radio>
                                            </div>
                                        </template>
                                    </el-table-column>
                                </template>
                            </el-table>
                        </div>
                        <div class="pageDiv">
                            <el-pagination v-model:current-page="current" v-model:page-size="size" background
                                layout="total, prev, pager, next" :total="total" prev-text="上一页" next-text="下一页"
                                @current-change="onCurrentChange" />
                        </div>
                    </div>
                </div>
            </el-splitter-panel>
            <el-splitter-panel size="45" height="100%"><iframe src="/Dojo官方教程中文翻译.pdf"
                    style="height:99%;width:99%;"></iframe></el-splitter-panel>
        </el-splitter>
    </div>
</template>