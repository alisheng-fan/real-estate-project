<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { nextTick, onMounted, ref, watch } from 'vue'

onMounted(async () => {
    nextTick()
    reloadActiveNames();
})

const reloadActiveNames = () => {
    for (let i = 0; i < formData.value.length; i++) {
        activeNames.value.push(formData.value[i]["id"])
    }
    activeNames.value = activeNames.value.filter((item, index) => {
        return activeNames.value.indexOf(item) === index;
    })
}

const activeNames = ref(['1', '2']);//默认展开的折叠面板
const dataForm = ref({})//表单数据
const resetDataForm = ref(JSON.parse(JSON.stringify(dataForm.value)))//重置表单数据
const rules = ref({

})//验证规则
const rulesFormRef = ref(null)

const formData = ref([
    { id: Math.random().toString() },
])

const addOtherRow = () => {
    formData.value.push({ id: Math.random().toString() })
    reloadActiveNames();
}

const deleteOtherRow = (index, item) => {
    if (formData.value.length == 1) {
        ElMessage.warning('至少保留一个')
        return;
    }
    formData.value.splice(index, 1)
}
</script>
<template>
    <div style="height:calc(100vh - 100px);overflow: auto;">
        <el-collapse v-model="activeNames">
            <el-collapse-item name="1" title="建设方案信息">
                <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                    <el-row>
                        <el-col :span="6"><el-form-item label="建设方案编号"><el-input placeholder=""
                                    disabled></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="规划设计方案审查意见复函编号或建设工程规划许可证">规划设计方案审查意见复函编号或建设工程规划许可证
                                    </div>
                                </template><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="规划设计方案审查意见复函批复日期或建设工程规划许可证日期（多个的取最早的一个日期填写）">
                                        规划设计方案审查意见复函批复日期或建设工程规划许可证日期（多个的取最早的一个日期填写）
                                    </div>
                                </template><el-date-picker placeholder="" type="date" format="YYYY-MM-DD"
                                    value-format="YYYY-MM-DD" clearable></el-date-picker></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="分期情况"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="土地出让现状"><el-input placeholder=""
                                    disabled></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="建筑规模"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="计划开工日期"><el-date-picker placeholder="" type="date"
                                    format="YYYY-MM-DD" value-format="YYYY-MM-DD"
                                    clearable></el-date-picker></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="计划完成日期"><el-date-picker placeholder="" type="date"
                                    format="YYYY-MM-DD" value-format="YYYY-MM-DD"
                                    clearable></el-date-picker></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="经办人"><el-input placeholder=""
                                    disabled></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="经办人手机号码"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"></el-col>
                        <el-col :span="6"></el-col>
                    </el-row>
                </el-form>
            </el-collapse-item>
            <div v-for="(item, index) in formData" style="border-bottom: 1px solid #333;">
                <el-collapse-item :name="item.id">
                    <template #title>
                        <div style="display: flex;justify-content: space-between;align-items: center;width:100%">
                            <span>物业管理区域</span>
                            <div><el-button type="info" round
                                    style="height: 25px !important;font-size: 12px !important;"
                                    @click.stop="addOtherRow">新增</el-button><el-button type="warning" round
                                    style="height: 25px !important;font-size: 12px !important;"
                                    @click.stop="deleteOtherRow(index, item)">删除</el-button>
                            </div>
                        </div>
                    </template>
                    <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                        <el-row>
                            <el-col :span="6"><el-form-item label="物业管理区域"><el-input
                                        placeholder=""></el-input></el-form-item></el-col>
                            <el-col :span="6"><el-form-item label="四至范围"><el-input
                                        placeholder=""></el-input></el-form-item></el-col>
                            <el-col :span="6"></el-col>
                            <el-col :span="6"></el-col>
                        </el-row>
                    </el-form>
                </el-collapse-item>
            </div>
            <el-collapse-item name="2">
                <template #title>
                    <div style="display: flex;justify-content: space-between;align-items: center;width:100%">
                        <span>其他事项说明</span>
                        <div><el-button type="info" round style="height: 25px !important;font-size: 12px !important;"
                                @click.stop="">新增</el-button><el-button type="warning" round
                                style="height: 25px !important;font-size: 12px !important;"
                                @click.stop="">删除</el-button>
                        </div>
                    </div>
                </template>
                <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                    <el-row>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="本项目红线范围外方向">本项目红线范围外方向
                                    </div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="距离范围（米）"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="是否有墓地"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="是否有化工厂"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                </el-form>
                <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                    <el-row>
                        <el-col :span="6"><el-form-item label="是否有垃圾场"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"></el-col>
                        <el-col :span="6"></el-col>
                        <el-col :span="6"></el-col>
                    </el-row>
                </el-form>
            </el-collapse-item>
        </el-collapse>
    </div>
    <div style="position: fixed;left: 55%;bottom: 20px;transform: translateX(-55%);"><el-button type="info">保
            存</el-button></div>
</template>
<style scoped lang="scss"></style>