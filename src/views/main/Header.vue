<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore()
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const Back = () => {
    router.push("/login")
}

const userIdentityList = ref([]);
const showIdentity = ref(false);
onMounted(() => {
    // if (store.currUserInfo.userName != "管理员") {
        showIdentity.value = true;
        userIdentityList.value = JSON.parse(store.currUserInfo.userIdentity);
    // }
})

//重新选择身份
const reloadIdentity = (row) => {
    if (row.identityname != store.thisIdentity) {
        store.thisIdentity = row.identityname;
    }
}

</script>
<template>
    <el-header>
        <el-icon style="margin-right: 17px;" @click="store.isCollapse = !store.isCollapse">
            <Expand v-show="store.isCollapse" />
            <Fold v-show="!store.isCollapse" />
        </el-icon>
        <span style="font-size:15px;font-weight: bold;color:#333333;">{{ store.menuname }}</span>
        <div style="height:40px;line-height: 40px;vertical-align: middle;position: absolute;right:40px">
            <el-select v-show="showIdentity"  v-model="store.thisIdentity" placeholder="" style="width:130px;margin-right: 50px;">
                <el-option v-for="row in userIdentityList" :label="row.identityname" :value="row.identityname"
                    @change="reloadIdentity(row)">
                    {{ row.identityname }}
                </el-option>
            </el-select>
            <span style="font-size:15px;font-weight: bold;color:#333333;">
                {{ store.currUserInfo.userName }}
                &emsp;
                <span style="cursor: pointer;" @click="Back()">退出&emsp;
                    &emsp;</span>
            </span>
        </div>
    </el-header>
</template>
<style scoped lang="scss">
.el-header {
    height: 50px;
    display: flex;
    align-items: center;
    background-color: #eee;
}
</style>
@/views/main/Collapse