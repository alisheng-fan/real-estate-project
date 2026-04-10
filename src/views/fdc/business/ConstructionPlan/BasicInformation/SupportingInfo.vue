<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { Search, Plus, Delete, Upload, Check } from '@element-plus/icons-vue'
const tableDataZGS = ref([])
const tableColumnsZGS = ref([{
    label: '选择',
    prop: '',
    width: '7%',
    fixed: true,
},
{
    label: '序号',
    prop: '',
    width: '7%',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
        if (column.label = this.label) {
            return index += (currentZGS.value - 1) * sizeZGS.value + 1;
        }
    }
},
{
    label: '分期',
    prop: 'roleName',
    width: '10%'
},
{
    label: '楼栋名称',
    prop: 'roleKey',
    width: '15%'
},
{
    label: '配套名称',
    prop: '',
    width: '15%'
}, {
    label: '建筑规模（㎡）',
    prop: '',
    width: '17%'
}, {
    label: '用地面积（㎡）',
    prop: '',
    width: '17%'
}, {
    label: '配套性质',
    prop: '',
    width: '15%'
}, {
    label: '配套类型1',
    prop: '',
    width: '15%'
}, {
    label: '配套类型2',
    prop: '',
    width: '15%'
}, {
    label: '配套类型3',
    prop: '',
    width: '15%'
}, {
    label: '建设位置',
    prop: '',
    width: '15%'
}, {
    label: '建设位置说明',
    prop: '',
    width: '15%'
}, {
    label: '交用方式',
    prop: '',
    width: '15%'
}, {
    label: '备注',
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
                <el-col :span="24"><el-button :icon="Plus" type="info" @click="">新增</el-button><el-button :icon="Check"
                        type="info" @click="">保存</el-button><el-button :icon="Delete" type="info"
                        @click="">删除</el-button><el-button :icon="Search" type="info" @click="">筛选</el-button></el-col>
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