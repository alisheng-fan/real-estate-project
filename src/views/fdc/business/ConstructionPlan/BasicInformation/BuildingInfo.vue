<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { Search, Plus, Delete, Upload, Check } from '@element-plus/icons-vue'
const tableDataZGS = ref([])
const tableColumnsZGS = ref([{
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
            return index += (currentZGS.value - 1) * sizeZGS.value + 1;
        }
    }
},
{
    label: '分期',
    prop: 'roleName',
    width: '80px'
},
{
    label: '楼号',
    prop: 'roleKey',
    width: '120px'
},
{
    label: '建筑面积',
    prop: '',
    width: '120px'
}, {
    label: '地上建筑面积',
    prop: '',
    width: '120px'
}, {
    label: '地下建筑面积',
    prop: '',
    width: '120px'
}, {
    label: '其中住宅建筑面积',
    prop: '',
    width: '140px'
}, {
    label: '其中商业建筑面积',
    prop: '',
    width: '140px'
}, {
    label: '其中办公建筑面积',
    prop: '',
    width: '140px'
}, {
    label: '其中其他建筑面积',
    prop: '',
    width: '140px'
}, {
    label: '住宅套数',
    prop: '',
    width: '120px'
}, {
    label: '建设工程规划许可证',
    prop: '',
    width: '150px'
}, {
    label: '建筑工程施工许可证',
    prop: '',
    width: '150px'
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
                        @click="">筛选</el-button><el-button :icon="Plus" type="info" @click="">新增楼栋</el-button></el-col>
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