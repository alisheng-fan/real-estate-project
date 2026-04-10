<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import axios from 'axios';
import { useTokenStore } from "@/store/myToken";
import { reqLogout } from '@/store/api/login-api';
import router from '@/router';
import { ElMessageBox } from 'element-plus';
const store = useTokenStore();


onMounted(async () => {
    await nextTick();
})

// 跳转页面
const gotorouter = (url) => {
    //打开新页面
    const resolved = router.resolve(url);
    window.open(resolved.href, '_blank')
}

// 退出
async function loginOut() {
    let confirmType = "";
    await ElMessageBox.confirm(
        '是否确认退出?',
        '确认',
        {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }
    ).then((type) => {
        confirmType = type;
    }).catch((type) => {
        confirmType = type;
    })

    if (confirmType == 'confirm') {
        try {
            await reqLogout();
        } catch (e) {
            // 忽略退出接口错误，仍然清理本地状态
            console.error(e);
        }
        store.token = '';
        store.clearCurrentUser();
        router.push('/login');
        window.location.reload();
    }
}
</script>
<template>
    <div class="mainDivStyle">
        <div class="headRight">
            <div id="loginOut" @click="loginOut">退出</div>
            <div class="userName"><span>{{ store.currentUser.username }}</span>
            </div>
        </div>
        <div style="text-align: center;color:white;padding-bottom: 198px;">
            <div @click="gotorouter('ht/home')" class="menuContentBox menuContentBox1">权限管理系统</div>
            <div @click="gotorouter('fdc/home')" class="menuContentBox menuContentBox2">房地产开发管理平台</div>
        </div>
        <div class="bottomContent">技术支持：北京市测绘设计研究院</div>
    </div>
</template>
<style scoped lang="scss">
.mainDivStyle {
    background-image: url('@/style/images/menu_bg.png');
    width: 100%;
    height: 100%;
    line-height: 100%;
    vertical-align: middle;
    overflow: hidden;
    background-repeat: no-repeat;
    background-size: cover;
    display: flex;
    justify-content: center;
    align-items: center;
}

.menuContentBox {
    width: 260px;
    height: 148px;
    line-height: 148px;
    margin: 5px;
    display: inline-table;
    text-align: center;
    font-size: 24px;
    color: white;
    vertical-align: middle;
    cursor: pointer;
}

.menuContentBox1 {
    background-color: rgb(216, 143, 65);
}

.menuContentBox1:hover {
    background-color: rgb(229, 143, 52) !important;
}

.menuContentBox2 {
    background-color: rgb(65, 216, 207)
}

.menuContentBox2:hover {
    background-color: rgb(52, 229, 218) !important;
}

.bottomContent {
    width: 100%;
    text-align: center;
    position: absolute;
    bottom: 10px;
    color: white;
}

.headRight {
    position: absolute;
    top: 40px;
    height: 38px;
    right: 10px;
}

#loginOut {
    width: 99px;
    height: 38px;
    color: #fff;
    line-height: 38px;
    font-size: 23px;
    float: right;
    margin-right: 60px;
    cursor: pointer;
    background-image: url('@/style/images/login_out.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position-x: 60px;
}

.userName {
    width: 39px;
    height: 38px;
    color: #fff;
    line-height: 38px;
    font-size: 23px;
    float: right;
    margin-right: 30px;
    background-image: url('@/style/images/userName_icon.png');
    background-size: contain;
    background-repeat: no-repeat;

    span {
        position: relative;
        right: 385px;
        text-align: right;
        width: 370px;
        display: block;
    }
}
</style>
