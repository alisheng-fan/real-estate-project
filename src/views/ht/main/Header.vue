<script setup lang="ts">
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore();
</script>
<template>
    <div class="titleDiv">
        <div style="background: #3396D9;border-bottom: 1px solid #3396D9;height: 70px;overflow: hidden;">
            <img alt="" src="@/style/images/logo.jpg"
                style="width: 50px ;height: 50px;border-radius: 50px;margin: 10px 20px 10px;float: left;">
            <span class="userContenet" style="font-size: 25px;font-weight: bold;">权限管理系统</span>
            <div style="height: 70px;line-height: 70px;vertical-align: middle;float: right;">
                <span class="userContenet">当前用户:<span style="margin-left: 5px;">{{ store.currentUser.username
                        }}</span></span>
                <a href="javascript:;"
                    style="width:20px;height:20px;background-image: url(@/style/images/login_out.png);display: none;margin: 25px 25px;background-size: 100%;"></a>
            </div>

        </div>
    </div>
</template>
<style scoped lang="scss">
.titleDiv {
    width: 100%;
    height: 70px;
    border-bottom: 1px solid #1a466a;
    line-height: 30px;
    color: #8e8e8e;
    background-color: #1a466a;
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
</style>