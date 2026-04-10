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
        <el-collapse-item name="1" title="业务信息">
            <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                <el-row>
                    <el-col :span="6"><el-form-item label="业务编号"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="上报机关"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="业务细类"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="项目名称"><el-select placeholder="">
                            </el-select></el-form-item></el-col>

                </el-row>
            </el-form>
        </el-collapse-item>
    </el-collapse>
    <div style="position: fixed;left: 55%;bottom: 20px;transform: translateX(-55%);"><el-button type="info">保
            存</el-button></div>
</template>
<style scoped lang="scss"></style>