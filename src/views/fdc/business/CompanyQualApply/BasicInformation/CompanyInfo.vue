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
        <el-collapse-item name="1">
            <template #title>
                <div style="display: flex;justify-content: space-between;align-items: center;width:100%">
                    <span>企业基本信息</span><el-button type="info" round
                        style="height: 25px !important;font-size: 12px !important;margin-right: 60px"
                        @click.stop="">上传证件</el-button>
                </div>
            </template>
            <el-form :model="dataForm" :rules="rules" ref="rulesFormRef" label-width="140px">
                <el-row>
                    <el-col :span="6"><el-form-item label="企业名称"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="统一社会信用代码"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="企业经济类型"><el-select placeholder="" disabled>
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="国企类型"><el-select placeholder="" disabled>
                            </el-select></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="注册地址_省(自治区、直辖市)">注册地址_省(自治区、直辖市)</div>
                            </template><el-select placeholder="" disabled>
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="注册地址_县（区、市、旗)">注册地址_县（区、市、旗)</div>
                            </template><el-select placeholder="" disabled>
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="营业执照注册地址">营业执照注册地址</div>
                            </template><el-input placeholder="" disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="注册地址_邮编"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="办公地址_县（区、市、旗)">办公地址_县（区、市、旗)</div>
                            </template><el-select placeholder="" disabled>
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="办公地址_路（道、巷、乡、镇)">办公地址_路（道、巷、乡、镇)</div>
                            </template><el-input placeholder="" disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="办公地址_号（村)"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="办公地址_邮编"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="资质证书编号"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="资质证书有效期">资质证书有效期</div>
                            </template><el-date-picker placeholder="" type="date" format="YYYY-MM-DD"
                                value-format="YYYY-MM-DD" clearable disabled></el-date-picker></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="联系人"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="联系人手机"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="办公电话"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="注册资本（万元）">注册资本（万元）</div>
                            </template><el-input placeholder="" disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="注册资本币种"><el-select placeholder="" disabled>
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="折合人民币（万元）">
                                    折合人民币（万元）</div>
                            </template><el-input placeholder="" disabled></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="实收资本（万元）"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="实收资本币种">实收资本币种</div>
                            </template><el-select placeholder="" disabled>
                            </el-select></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="开户银行"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="开户银行账号"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="企业网址"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="电子邮箱">电子邮箱</div>
                            </template><el-input placeholder="" disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="成立时间"><el-date-picker placeholder="" type="date"
                                format="YYYY-MM-DD" value-format="YYYY-MM-DD" clearable
                                disabled></el-date-picker></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="主管部门"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="批准从事房地产开发经营业务的开发主管部门">
                                    批准从事房地产开发经营业务的开发主管部门</div>
                            </template><el-input placeholder="" disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item><template v-slot:label>
                                <div class="custom-label" title="批准从事房地产开发经营业务的批准时间（第一次批准时间）">
                                    批准从事房地产开发经营业务的批准时间（第一次批准时间）</div>
                            </template><el-input placeholder="" disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="营业执照注册号"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="经营范围"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                </el-row>
                <el-row>
                    <el-col :span="6"><el-form-item label="企业简历"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="奖励"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="处罚"><el-input placeholder=""
                                disabled></el-input></el-form-item></el-col>
                    <el-col :span="6"><el-form-item label="共享工商登记信息"><a
                                class="link-blue">共享工商登记信息</a></el-form-item></el-col>
                </el-row>
            </el-form>
        </el-collapse-item>
    </el-collapse>
</template>
<style scoped lang="scss"></style>