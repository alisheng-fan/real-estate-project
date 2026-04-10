<!-- <script setup lang="ts">
import { DefineProps } from 'vue';

const props = defineProps({
    menu:{
        type:Array,
        default:() => []
    }
})
</script>
<template>
    <el-menu>
        <template v-for="item in menu">
            <el-sub-menu :key="item.menuid" :index="item.menuid" v-if="item.child && item.child.length">
                <template #title>
                    <span>{{ item.menuname }}</span>
                </template>
                <RecursiveMenu :menu="item.child"></RecursiveMenu>
            </el-sub-menu>
            <el-menu-item v-else :index="item.menuid"><template #title>{{ item.menuname }}</template></el-menu-item>
        </template>
    </el-menu>
</template>
<style scoped lang="scss">
</style> -->


<script setup lang="ts">
import { DefineProps } from 'vue';

const props = defineProps({
    items: {
        type: Array,
        default: () => []
    }
})
</script>
<template>
    <template v-for="item in items" :key="item.menuid">
        <el-sub-menu :key="item.menuid" :index="item.menuid" v-if="item.child && item.child.length">
            <template #title>
                <el-icon>
                    <Document />
                </el-icon>
                <span>{{ item.menuname }}</span>
            </template>
            <RecursiveMenu :items="item.child"></RecursiveMenu>
        </el-sub-menu>
        <el-menu-item v-else :index="item.menuid"><template #title><el-icon>
                    <Document />
                </el-icon>{{ item.menuname }}</template></el-menu-item>
    </template>
</template>
<style scoped lang="scss">
:deep(.el-sub-menu__title) {
    font-weight: bold;
}
</style>