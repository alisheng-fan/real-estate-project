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
    <div style="height:calc(100vh - 85px);width:100%;overflow-y: auto;background-color: white;"><iframe
            src="/Dojo官方教程中文翻译.pdf" style="height:99%;width:99%;"></iframe></div>
</template>
<style scoped lang="scss"></style>