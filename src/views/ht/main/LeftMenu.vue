<script setup lang="ts">
import { ref, onMounted, watch, nextTick, reactive } from 'vue';
import RecursiveMenu from './RecursiveMenu.vue';
import { useTokenStore } from '@/store/myToken'
import { ElMessage } from 'element-plus';
const store = useTokenStore()

onMounted(async () => {
    await nextTick();
    getMenu(store.htMenuList[0]['child'][0]["menuid"]);//默认打开第一个
})

//监听当前页变化
watch(() => store.htTabIndex, (newValue) => {
    const thisIndex = findNodeById(menuList, newValue)
    if (thisIndex) {
        active.value = thisIndex.menuid;
    } else {
        active.value = "";
    }
})

//监听当前页变化
watch(() => store.htMenuList, (newValue) => {
    menuList = newValue
}, { deep: true })

let menuList = store.htMenuList;//获取左侧树菜单

const active = ref('')

//获取当前节点
const getMenu = (key) => {
    const index = findNodeById(menuList, key);
    if (!index) {
        ElMessage("未找到相应节点")
    } else {
        store.htTabIndex = index.menuid;
        const thisIndex = findNodeById(menuList, index.menuid)
        if (thisIndex) {
            active.value = thisIndex.menuid;
        } else {
            active.value = "";
        }
    }
}

//遍历数据获取当前节点
function findNodeById(tree, targetId) {
    for (const node of tree) {
        if (node.menuid === targetId) return node;
        if (node.child) {
            const found = findNodeById(node.child, targetId);
            if (found) return found;
        }
    }
    return false;
}
</script>
<template>
    <el-menu @select="getMenu" :default-active="active" :default-openeds="[1]">
        <RecursiveMenu :items="menuList"></RecursiveMenu>
    </el-menu>
</template>
<style scoped lang="scss">
.el-menu {
    height: 100%
}
</style>