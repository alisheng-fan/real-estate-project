<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { Search, Plus, Delete, Upload, Check } from '@element-plus/icons-vue'
const tableDataTZR = ref([])
const tableColumnsTZR = ref([{
    label: '选择',
    prop: '',
    width: '80px',
    fixed: true,
},
{
    label: '序号',
    prop: '',
    width: '80px',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
        if (column.label = this.label) {
            return index += (currentTZR.value - 1) * sizeTZR.value + 1;
        }
    }
},
{
    label: '分期',
    prop: 'roleName',
    width: '80px'
},
{
    label: '建设规模（㎡）',
    prop: 'roleKey',
    width: '130px'
},
{
    label: '住宅规模（㎡）',
    prop: '',
    width: '130px'
}, {
    label: '商业建筑规模（㎡）',
    prop: '',
    width: '160px'
}, {
    label: '办公建筑规模（㎡）',
    prop: '',
    width: '160px'
}, {
    label: '其他建筑规模（㎡）',
    prop: '',
    width: '160px'
}, {
    label: '商业住宅建筑规模（㎡）',
    prop: '',
    width: '190px'
}, {
    label: '保障性住宅建筑规模（㎡）',
    prop: '',
    width: '200px'
}, {
    label: '共有产权住房建筑规模（㎡）',
    prop: '',
    width: '210px'
}, {
    label: '计划开工日期',
    prop: '',
    width: '120px'
}, {
    label: '计划竣工日期',
    prop: '',
    width: '120px'
},])
const currentTZR = ref(1)
const sizeTZR = ref(10)
const totalTZR = ref(0)

const onCurrentChangeTZR = () => {

}

const tableDataQY = ref([])
const tableColumnsQY = ref([{
    label: '选择',
    prop: '',
    width: '80px',
    fixed: true,
}, {
    label: '查看',
    prop: '',
    width: '80px',
    fixed: true,
},
{
    label: '序号',
    prop: '',
    width: '80px',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
        if (column.label = this.label) {
            return index += (currentQY.value - 1) * sizeQY.value + 1;
        }
    }
},
{
    label: '建设规模（㎡）',
    prop: 'roleKey',
    width: '140px'
},
{
    label: '住宅规模（㎡）',
    prop: '',
    width: '140px'
}, {
    label: '商业建筑规模（㎡）',
    prop: '',
    width: '160px'
}, {
    label: '办公建筑规模（㎡）',
    prop: '',
    width: '160px'
}, {
    label: '其他建筑规模（㎡）',
    prop: '',
    width: '160px'
}, {
    label: '商业住宅建筑规模（㎡）',
    prop: '',
    width: '180px'
}, {
    label: '保障性住宅建筑规模（㎡）',
    prop: '',
    width: '200px'
}, {
    label: '共有产权住房建筑规模（㎡）',
    prop: '',
    width: '220px'
}, {
    label: '计划开工日期',
    prop: '',
    width: '140px'
}, {
    label: '计划竣工日期',
    prop: '',
    width: '140px'
}])
const currentQY = ref(1)
const sizeQY = ref(10)
const totalQY = ref(0)

const onCurrentChangeQY = () => {

}
</script>
<template>
    <div style="height:calc(100vh - 100px);width:100%;display: flex;flex-direction: column;">
        <div style="flex: 1;width:100%;display: flex;flex-direction: column;">
            <el-row>
                <el-col :span="24"><el-button :icon="Check" type="info" @click="">保存</el-button><el-button
                        :icon="Delete" type="info" @click="">删除</el-button><el-button :icon="Search" type="info"
                        @click="">筛选</el-button><el-button type="info" @click="">更新计算结果</el-button></el-col>
            </el-row>
            <div style="flex:1;width:100%">
                <el-table class=" eltableStyle" :data="tableDataTZR">
                    <template v-for="column in tableColumnsTZR">
                        <el-table-column :prop="column.prop" :label="column.label" :width="column.width"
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
                <el-pagination v-model:current-page="currentTZR" v-model:page-size="sizeTZR" background
                    layout="total, prev, pager, next" :total="totalTZR" prev-text="上一页" next-text="下一页"
                    @current-change="onCurrentChangeTZR" />
            </div>
        </div>
        <div style="flex: 1;width:100%;display: flex;flex-direction: column;">
            <el-row>
                <el-col :span="24">分期信息-合计</el-col>
            </el-row>
            <el-row>
                <el-col :span="24"><el-button :icon="Search" type="info" @click="">筛选</el-button></el-col>
            </el-row>
            <div style="flex:1;width:100%">
                <el-table class=" eltableStyle" :data="tableDataQY">
                    <template v-for="column in tableColumnsQY">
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
                <el-pagination v-model:current-page="currentQY" v-model:page-size="sizeQY" background
                    layout="total, prev, pager, next" :total="totalQY" prev-text="上一页" next-text="下一页"
                    @current-change="onCurrentChangeQY" />
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss"></style>