<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { Search, Plus, Delete, Upload, Check } from '@element-plus/icons-vue'
const tableDataTZR = ref([])
const tableColumnsTZR = ref([{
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
            return index += (currentTZR.value - 1) * sizeTZR.value + 1;
        }
    }
},
{
    label: '投资人姓名',
    prop: 'roleName',
    width: '20%'
},
{
    label: '投资人身份证号',
    prop: 'roleKey',
    width: '15%'
},
{
    label: '投资比例(%)',
    prop: '',
    width: '15%'
}, {
    label: '投资额(万元)',
    prop: '',
    width: '15%'
}, {
    label: '投资人地址',
    prop: '',
    width: '15%'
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
            return index += (currentQY.value - 1) * sizeQY.value + 1;
        }
    }
},
{
    label: '投资企业名称',
    prop: 'roleName',
    width: '20%'
},
{
    label: '投资企业统一社会信用代码',
    prop: 'roleKey',
    width: '15%'
},
{
    label: '出资比例(%)',
    prop: '',
    width: '15%'
}, {
    label: '出资额(万元)',
    prop: '',
    width: '15%'
}, {
    label: '投资企业注册地',
    prop: '',
    width: '15%'
},])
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
                        @click="">筛选</el-button><el-button type="info" @click="">新增投资人</el-button><el-button type="info"
                        @click="">上传证件</el-button></el-col>
            </el-row>
            <div style="flex:1;width:100%">
                <el-table class=" eltableStyle" :data="tableDataTZR">
                    <template v-for="column in tableColumnsTZR">
                        <el-table-column type="selection" min-width="8%" fixed="ture"></el-table-column>
                        <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
                            :formatter="column.formatter" :fixed="column.fixed">
                            <template #default="scope">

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
                <el-col :span="24"><el-button :icon="Check" type="info" @click="">保存</el-button><el-button
                        :icon="Delete" type="info" @click="">删除</el-button><el-button :icon="Search" type="info"
                        @click="">筛选</el-button><el-button type="info" @click="">新增/选择投资企业</el-button><el-button
                        type="info" @click="">上传证件</el-button></el-col>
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