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
    <el-collapse v-model="activeNames">
        <el-collapse-item name="1" title="项目基本信息">
            <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                <el-row>
                    <el-col :span="6"><el-form-item label="项目名称"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="建设单位"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="项目编号"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="项目类型"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="项目所在区"><el-select placeholder="">
                            </el-select disabled></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="项目地址"><el-input
                                placeholder=""></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="四至范围"><el-input
                                placeholder=""></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="关联规证号"><el-input
                                placeholder=""></el-input></el-form-item></el-col>
                </el-row>
            </el-form>
        </el-collapse-item>
    </el-collapse>
    <div style="position: fixed;left: 55%;bottom: 20px;transform: translateX(-55%);"><el-button type="info">保
            存</el-button></div>
</template>
<style scoped lang="scss"></style>