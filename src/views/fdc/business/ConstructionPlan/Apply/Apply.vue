<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Search, Plus, Edit, Delete, Avatar, Back, CirclePlus } from '@element-plus/icons-vue'
import router from '@/router';
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore()
const tableData = ref([]);
const tableColumns = ref([
    {
        label: '',
        prop: '',
        width: '5%',
        fixed: true,
    },
    {
        label: '序号',
        prop: '',
        width: '5%',
        fixed: true,
        formatter: function (row, column, cellValue, index) {
            if (column.label = this.label) {
                return index += (current.value - 1) * size.value + 1;
            }
        }
    },
    {
        label: '业务编号',
        prop: '',
        width: '10%'
    },
    {
        label: '建设方案编号',
        prop: '',
        width: '10%'
    },
    {
        label: '项目名称',
        prop: '',
        width: '10%'
    },
    {
        label: '分期情况',
        prop: '',
        width: '10%'
    },
    {
        label: '总建筑规模（㎡）',
        prop: '',
        width: '10%'
    },
    {
        label: '项目所在区',
        prop: '',
        width: '10%'
    },
    {
        label: '方案状态',
        prop: '',
        width: '10%'
    },
])

const current = ref(1);//页签
const size = ref(10);//每页数量
const total = ref(0);//总数
const menuname = ref('')//菜单名称
const loading = ref(false);

onMounted(() => {
    queryData();
});

const queryData = async () => {

};

const onCurrentChange = (thispage) => {
    current.value = thispage;
    queryData();
}

const selecttionList = ref([]);//选中的业务
const handleSelectionChange = (val) => {
    selecttionList.value = val;
}

//企业资质新增（申请）
const addBusiness = () => {
    //打开新页面
    const resolved = router.resolve({
        path: '/fdc/JSFAGLSubPage',
        query: {
            stid: 1,
            menuItemId: 3,
            bizid: 3
        }
    });
    window.open(resolved.href, '_blank')
}

</script>

<template>
    <div class="page-wrapper">
        <el-card class="toolbar-card">
            <!-- <el-row>
                <el-col :span="24">菜单名称：<el-input placeholder="" v-model="menuname" style="width:200px"
                        clearable></el-input>
                    <el-button :icon="Search" type="info" style="margin-left: 20px;"
                        @click="queryData">搜索</el-button></el-col>
            </el-row> -->
            <el-row style="margin-top: 10px;">
                <el-col :span="24">
                    <el-button :icon="Search" type="info" style="margin-left: 20px;" @click="">筛选</el-button>
                    <el-button type="info" style="margin-left: 20px;" @click="addBusiness">新建</el-button>
                    <el-button type="info" style="margin-left: 20px;" @click="">提交</el-button><el-button type="info"
                        style="margin-left: 20px;" @click="">删除</el-button>
                </el-col>
            </el-row>
        </el-card>

        <el-card class="tree-card">
            <div style="height:100%;display: flex;flex-direction: column;">
                <div style="flex-grow: 1;height:0">
                    <el-table class="eltableStyle" :data="tableData" v-loading="loading"
                        @selection-change="handleSelectionChange">
                        <el-table-column type="selection" min-width="6%" fixed="ture"></el-table-column>
                        <template v-for="column in tableColumns">
                            <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
                                :formatter="column.formatter" :fixed="column.fixed">
                                <template #default="scope">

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
        </el-card>
    </div>
</template>

<style scoped lang="scss">
.page-wrapper {
    display: flex;
    flex-direction: column;
    gap: 12px;
    height: 100%;
}

.toolbar-card {
    flex: 0 0 auto;
}

.tree-card {
    flex: 1 1 auto;
    overflow: auto;
}
</style>
