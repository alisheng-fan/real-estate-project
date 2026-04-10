<script setup lang="ts">
import { reqLogout } from '@/store/api/login-api';
import router from '@/router';
import { useTokenStore } from "@/store/myToken";
import { ElMessageBox } from 'element-plus';
const store = useTokenStore();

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
    <div class="titleDiv">
        <div class="ht-console">
            <div class="logo">
            </div>
            <div style="position: absolute;right:40px;top:0px;">
                <span class="userContenet">当前用户:<span style="margin-left: 5px;">{{ store.currentUser.username
                }}</span><span style="margin: 0 10px 0 10px;">|</span>
                    <a class="logout" @click="loginOut"></a>
                </span>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
.titleDiv {
    height: 80px;
    background-image: url('@/style/images/navbar_red.png');
}

.userContenet {
    height: 70px;
    line-height: 70px;
    display: block;
    float: left;
    color: white;
    margin-right: 15px;
    font-size: 16px;
}

.ht-console {
    height: 60px;
    width: 200px;
    float: left;
    text-align: left;
}

.logo {
    background-image: url('@/style/images/LOGO.png');
    width: 400px;
    height: 100%;
    display: inline-block;
    margin-top: 10px;
    background-repeat: no-repeat;
}

.logout {
    width: 20px;
    height: 20px;
    background-image: url('@/style/images/login_out.png');
    // display: none;
    margin: 25px 25px;
    background-size: 100%;
    position: fixed;
    top: 0;
    right: 10px;
    cursor: pointer;
}
</style>