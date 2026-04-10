<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'

onMounted(async () => {

})

const activeNames = ref(['1']);//默认展开的折叠面板
const dataForm = ref({})//表单数据
const resetDataForm = ref(JSON.parse(JSON.stringify(dataForm.value)))//重置表单数据
const rules = ref({

})//验证规则
const rulesFormRef = ref(null)
</script>
<template>
    <div style="height:calc(100vh - 100px);overflow: auto;">
        <el-collapse v-model="activeNames">
            <el-collapse-item name="1">
                <template #title>
                    <div style="display: flex;justify-content: space-between;align-items: center;width:100%">
                        <span>工程负责人</span>
                        <div><el-button type="info" round
                                style="height: 25px !important;font-size: 12px !important;"@click.stop="">工作经历</el-button><el-button
                                type="info" round
                                style="height: 25px !important;font-size: 12px !important;margin-right: 60px"@click.stop="">上传证件</el-button>
                        </div>
                    </div>
                </template>
                <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                    <el-row>
                        <el-col :span="6"><el-form-item label="中文姓名"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="英文姓名"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="性别"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="民族"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="身份证件类型"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="证件号码"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="国籍"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="是否在职"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="出生年月"><el-date-picker placeholder="" type="date"
                                    format="YYYY-MM-DD" value-format="YYYY-MM-DD"
                                    clearable></el-date-picker></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="毕业时间"><el-date-picker placeholder="" type="date"
                                    format="YYYY-MM-DD" value-format="YYYY-MM-DD"
                                    clearable></el-date-picker></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="毕业学校"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="所学专业"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="学历"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="职称"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="职务"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="专业技术等级"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="专业"><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="办公电话"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="移动电话"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="通讯地址"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="任职起始时间"><el-date-picker placeholder="" type="date"
                                    format="YYYY-MM-DD" value-format="YYYY-MM-DD"
                                    clearable></el-date-picker></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="任职结束时间"><el-date-picker placeholder="" type="date"
                                    format="YYYY-MM-DD" value-format="YYYY-MM-DD"
                                    clearable></el-date-picker></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="备注"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"></el-col>
                    </el-row>
                </el-form>
            </el-collapse-item>
        </el-collapse>
    </div>
</template>
<style scoped lang="scss"></style>