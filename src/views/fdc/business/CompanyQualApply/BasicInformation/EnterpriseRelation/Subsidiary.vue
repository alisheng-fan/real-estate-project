<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { Search, Plus, Delete, Upload, Check } from '@element-plus/icons-vue'
const tableDataZGS = ref([])
const tableColumnsZGS = ref([{
    label: '选择',
    prop: '',
    width: '5%',
    fixed: true,
}, {
    label: '查看',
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
            return index += (currentZGS.value - 1) * sizeZGS.value + 1;
        }
    }
},
{
    label: '子公司姓名',
    prop: 'roleName',
    width: '20%'
},
{
    label: '子公司性质',
    prop: 'roleKey',
    width: '15%'
},
{
    label: '子公司组织机构代码',
    prop: '',
    width: '15%'
}, {
    label: '子公司统一社会信用代码',
    prop: '',
    width: '15%'
}, {
    label: '子公司注册地址',
    prop: '',
    width: '15%'
}, {
    label: '投资比例(%)',
    prop: '',
    width: '15%'
}, {
    label: '投资额(万元)',
    prop: '',
    width: '15%'
}, {
    label: '其他投资者',
    prop: '',
    width: '15%'
},])
const currentZGS = ref(1)
const sizeZGS = ref(10)
const totalZGS = ref(0)

const onCurrentChangeZGS = () => {

}
</script>
<template>
    <div style="height:calc(100vh - 100px);width:100%;display: flex;flex-direction: column;">
        <div style="flex: 1;width:100%;display: flex;flex-direction: column;">
            <el-row>
                <el-col :span="24"><el-button :icon="Check" type="info" @click="">保存</el-button><el-button
                        :icon="Delete" type="info" @click="">删除</el-button><el-button :icon="Search" type="info"
                        @click="">筛选</el-button><el-button :icon="Plus" type="info"
                        @click="">新增/选择子企业</el-button><el-button :icon="Upload" type="info"
                        @click="">上传证件</el-button></el-col>
            </el-row>
            <div style="flex:1;width:100%">
                <el-table class=" eltableStyle" :data="tableDataZGS">
                    <template v-for="column in tableColumnsZGS">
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
                <el-pagination v-model:current-page="currentZGS" v-model:page-size="sizeZGS" background
                    layout="total, prev, pager, next" :total="totalZGS" prev-text="上一页" next-text="下一页"
                    @current-change="onCurrentChangeZGS" />
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss"></style>