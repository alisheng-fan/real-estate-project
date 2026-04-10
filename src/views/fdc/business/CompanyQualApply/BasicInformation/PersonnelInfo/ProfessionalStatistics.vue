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
                        <span>有职称专业人员统计</span>
                        <div>
                        </div>
                    </div>
                </template>
                <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                    <el-row>
                        <el-col :span="12"><el-form-item label="企业在册职工人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="12"><el-form-item label="有职称的专业人员"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="建筑高级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="建筑中级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="建筑初级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="结构高级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="结构中级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="结构初级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="财务高级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="财务中级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="财务初级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="经济高级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="经济中级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="经济初级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="统计高级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="统计中级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="统计初级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="其他相关专业高级人数">其他相关专业高级人数</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="其他相关专业中级人数">其他相关专业中级人数</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="其他相关专业初级人数">其他相关专业初级人数</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="合计高级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="合计中级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="合计初级人数"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"></el-col>
                        <el-col :span="6"></el-col>
                        <el-col :span="6"></el-col>
                    </el-row>
                </el-form>
            </el-collapse-item>
        </el-collapse>
        <div style="position: fixed;left: 55%;bottom: 20px;transform: translateX(-55%);"><el-button type="info">保
                存</el-button></div>
    </div>
</template>
<style scoped lang="scss"></style>