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
                        <span>企业开发经营情况</span>
                        <div><el-button type="info" round
                                style="height: 25px !important;font-size: 12px !important;margin-right: 60px"
                                @click.stop="">上传证件</el-button>
                        </div>
                    </div>
                </template>
                <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                    <el-row>
                        <el-col :span="6"><el-form-item label="年份"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="完成房地产开发投资(万元)">完成房地产开发投资(万元)</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="施工房屋面积(万㎡)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="竣工房屋面积(万㎡)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="合格品率(%)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="优良品率(%)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="是否有重大工程质量事故">是否有重大工程质量事故</div>
                                </template><el-select placeholder="">
                                </el-select></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="备注"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                </el-form>
            </el-collapse-item>
        </el-collapse>
    </div>
    <div style=" position: fixed;left: 55%;bottom: 20px;transform: translateX(-55%);"><el-button type="info">保
            存</el-button></div>
</template>
<style scoped lang="scss"></style>