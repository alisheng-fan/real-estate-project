<script setup lang="ts">
import LeftMenu from '@/views/main/LeftMenu.vue'
import Header from '@/views/main/Header.vue'
import { onMounted, ref, watch } from 'vue'
import axios from 'axios';
import { useTokenStore } from "@/store/myToken";
// import { request } from '../utils/request';
const store = useTokenStore();
const isreload = ref(true);

onMounted(() => {

})

</script>
<template>
    <!-- <el-container>
        <LeftMenu></LeftMenu>
        <el-container class="header-and-main">
            <Header></Header>
            <el-main>
                <RouterView v-if="isreload"></RouterView>
            </el-main>
        </el-container>
    </el-container> -->
</template>
<style scoped lang="scss">
.header-and-main {
    flex-direction: column;
    height: 100vh;
}

</style>
