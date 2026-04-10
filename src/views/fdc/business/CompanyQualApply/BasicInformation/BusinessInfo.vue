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
        <el-collapse-item name="1" title="一级资质核定">
            <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                <el-row>
                    <el-col :span="6"><el-form-item label="业务编号"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="区"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="取证方式"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="上报机关"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="办理资金用途"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="是否建立质量保障体系">是否建立质量保障体系</div>
                            </template><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="是否具备社会保险缴凭证或转入证明">是否具备社会保险缴凭证或转入证明</div>
                            </template><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="备注"><el-input
                                placeholder=""></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="原资质等级"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="是否告知承诺：0否1是">是否告知承诺：0否1是</div>
                            </template><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="申报资质等级"><el-select placeholder="">
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="核定类型"><el-input
                                placeholder=""></el-input></el-form-item></el-col>
                </el-row>
            </el-form>
        </el-collapse-item>
    </el-collapse>
    <div style="position: fixed;left: 55%;bottom: 20px;transform: translateX(-55%);"><el-button type="info">保
            存</el-button></div>
</template>
<style scoped lang="scss"></style>