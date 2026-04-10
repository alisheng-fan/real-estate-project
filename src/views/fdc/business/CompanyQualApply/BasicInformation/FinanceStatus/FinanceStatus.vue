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
                        <span>企业财务状况</span>
                        <div><el-button type="info" round style="height: 25px !important;font-size: 12px !important;"
                                @click.stop="">新增</el-button><el-button type="info" round
                                style="height: 25px !important;font-size: 12px !important;"
                                @click.stop="">选择财务状况</el-button><el-button type="warning" round
                                style="height: 25px !important;font-size: 12px !important;"
                                @click.stop="">删除</el-button><el-button type="info" round
                                style="height: 25px !important;font-size: 12px !important;margin-right: 60px"
                                @click.stop="">上传证件</el-button>
                        </div>
                    </div>
                </template>
                <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                    <el-row>
                        <el-col :span="6"><el-form-item label="年份"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="总资产(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="流动资产合计(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="应收账款净额(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="存货净额(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="流动负债合计(万元)">流动负债合计(万元)</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="所有者权益合计(万元)">所有者权益合计(万元)</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="主营业务收入(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="主营业务成本(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="主营业务利润(万元)">主营业务利润(万元)</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="营业费用(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="管理费用(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="财务费用(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item><template v-slot:label>
                                    <div class="custom-label" title="其中：利息支出(万元)">其中：利息支出(万元)</div>
                                </template><el-input placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="利润总额(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                        <el-col :span="6"><el-form-item label="所得税(万元)"><el-input
                                    placeholder=""></el-input></el-form-item></el-col>
                    </el-row>
                    <el-row>
                        <el-col :span="6"><el-form-item label="净利润(万元)"><el-input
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