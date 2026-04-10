<script lang="js" setup>
import { onMounted, ref, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router';
import { useTokenStore } from "@/store/myToken";
import { reqLogin, reqMe } from '@/store/api/login-api';
// import dataUtilHelper from '@/common/dataUtilHelper';
import { ElMessage } from 'element-plus';

const ruleFormRef = ref(null)
const isLoading = ref(false)
const store = useTokenStore()
const route = useRoute()

// "username":"denglinhai",
// "password":"257D4C50C2E3FB229D3CBBEA76F9B79FA3143A4C28AD9EE1BEA91867CE9CDE4A"

const ruleForm = ref({
    username: 'denglinhai',
    password: '257D4C50C2E3FB229D3CBBEA76F9B79FA3143A4C28AD9EE1BEA91867CE9CDE4A'
})

const dialogTableVisible = ref(false)

const rules = ref({
    username: [
        { required: true, message: '用户名不能为空', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '密码不能为空', trigger: 'blur' }
    ]
})

const router = useRouter();
const code = ref('');
onMounted(() => {
    // ElMessage.success(store.flag)
    store.token = "";//初始化清空token

    //绑定监听事件
    window.addEventListener('keydown', keyDown);//
})

const userData = ref(null);//获取的用户信息

onUnmounted(() => {
    //销毁事件
    window.removeEventListener('keydown', keyDown, false)
});

//点击回车键登录
const keyDown = (e) => {
    if (e.keyCode == 13 || e.keyCode == 100) {
        login()
    }
}

const login = () => {
    isLoading.value = true;
    if (!ruleFormRef.value) {
        isLoading.value = false;
        return;
    }
    ruleFormRef.value.validate((valid) => {
        if (!valid) {
            isLoading.value = false;
            return;
        }
        reqLogin({
            username: ruleForm.value.username,
            password: ruleForm.value.password
        }).then(async (res) => {
            if (res.data && res.data.code === 200 && res.data.data && res.data.data.token) {
                store.token = res.data.data.token;
                try {
                    const meRes = await reqMe();
                    if (meRes.data && meRes.data.code === 200 && meRes.data.data) {
                        const u = meRes.data.data;
                        store.setCurrentUser({
                            userId: u.userId,
                            username: u.username,
                            nickName: u.nickName,
                            deptId: u.deptId,
                            roles: Array.isArray(u.roles) ? u.roles : undefined,
                            permissions: Array.isArray(u.permissions) ? u.permissions : undefined,
                        });
                    }
                } catch (e) {
                    console.warn('获取当前用户信息失败', e);
                }
                router.push("/menu");
            } else {
                ElMessage.error(res.data?.msg || '登录失败');
            }
            isLoading.value = false;
        }).catch(error => {
            isLoading.value = false;
            console.error(error);
            ElMessage.error('登录失败，请稍后重试');
        });
    })
}

const userIdentityList = ref([]);
const userInfo = ref(null);
//加载人员信息
async function loadUserInfo() {
    await reqGetUserLoginInfo({}).then(res => {
        if (res.data.isSuccess == "ok") {
            userInfo.value = JSON.parse(res.data.okString)
            userIdentityList.value = JSON.parse(userInfo.value.userIdentity);
        } else {
            ElMessage.error(res.data.errMessage);
        }
    }).catch(error => {
        console.log(error);
    });
}

const gotohome = (row) => {
    store.currUserInfo = userInfo.value;
    store.thisIdentity = row.identityname;
    router.push("/home")
}
</script>
<template>
    <div @keydown.enter="keyDown()" style="display: flex;justify-content: center;align-items: center;height:100%">
        <el-card>
            <template #header>
                <div style="text-align: center;">用户登录</div>
            </template>
            <el-form label-width="auto" style="max-width: 600px" :rules="rules" ref="ruleFormRef" :model="ruleForm">
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="ruleForm.username" style="width:240px;right:0px" placeholder="请输入用户名"
                        clearable />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="ruleForm.password" style="width:240px;right:0px" type="password"
                        placeholder="请输入密码" show-password />
                </el-form-item>
            </el-form>
            <template #footer>
                <div style="width:100%;text-align: center;">
                    <el-button type="primary" @click="login()" :loading="isLoading">登录</el-button>
                </div>
            </template>
        </el-card>
    </div>
</template>
<style lang="scss"></style>