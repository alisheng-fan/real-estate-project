<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { reqgetUserMenu } from '@/store/api/system-api'
import { ElMessage } from 'element-plus';
import { useRouter, useRoute } from 'vue-router';
import { useTokenStore } from "@/store/myToken";
import { url } from 'inspector';
const router = useRouter();
const route = useRoute();
const store = useTokenStore();
const menuList = ref([
    {
            menuname:'',
            menuid:'',
            routerurl:'',
    }
] as any)

onMounted(() => {
    loadLeftMenu();
})

//切换身份，刷新树菜单
const reloadKey = ref(Math.random());//强制刷新参数
watch(() => store.thisIdentity, () => {
    loadLeftMenu();
});

const loadLeftMenu = () => {
    // reqgetUserMenu({}).then(res => {
    //     if (res.data.isSuccess == "ok") {
    //         let data = JSON.parse(res.data.okString);
    //         var thisIdentity = store.thisIdentity;
    //         var newData = data;
    //         if (store.currUserInfo.loginName != 'admin') {
    //             newData = [];
    //             for (var i = 0; i < data.length; i++) {
    //                 if (data[i]["identity"].indexOf(thisIdentity) != -1) {
    //                     newData.push(data[i]);
    //                 }
    //             }
    //         }
    //         menuList.value = newData.filter(father => {
    //             let Arr = newData.filter(child => father.menuid == child.parentid)    //返回每一项的子级数组
    //             Arr.length > 0 ? father.children = Arr : ''   //如果存在子级，则给父级添加一个children属性，并赋值
    //             return father.parentid == "0";      //返回第一层
    //         });

    //         store.treeList = menuList.value;
    //         loadfirstRouter(menuList.value)
    //     } else {
    //         ElMessage.error(res.data.errMessage)
    //     }
    // }).catch(error => {
    //     console.error(error);
    // })
}

const isChoose = ref(false) //是否选中打开页面
const active = ref(null);
//默认打开第一个页面
const loadfirstRouter = (data) => {
    isChoose.value = false;
    active.value = null;
    reloadKey.value = Math.random();
    for (let i = 0; i < data.length; i++) {
        if (!isChoose.value) {
            if (data[i]["routerurl"] != "") {
                openChild(data[i]["routerurl"], data[i]["menuname"]);
                active.value = data[i]["menuid"];
                isChoose.value = true;
            }
            if (data[i]["children"]) {
                loadfirstRouter(data[i]["children"]);
            }
        }
    }
}

const openChild = (url, name) => {
    if (url) {
        store.routerRandom = Math.random();
        store.menuname = name;
        router.push(url)
    }
}

const getMenu = (index) => {
    active.value = index;
}

const loadTitleIcon = (icon) => {
    return new URL('../../../src/style/images/tree/' + icon + '.png', import.meta.url).href;
}

const loadTitleIconHover = (icon) => {
    return new URL('/images/tree/' + icon + '_hover.png', import.meta.url).href;
}
</script>
<template>
    <el-aside>
        <a href="" class="logo">
            <div style="display: contents;" v-show="!store.isCollapse">
                <!-- <img style="width: 40px; height: 40px;margin-right: 10px;top:11px"src="@/style/images/main/bismlogo.png"></img> -->
                房地产开发管理系统</div>
        </a>
        <el-menu :key="reloadKey" @select="getMenu" :default-active="active" router unique-opened
            :collapse="store.isCollapse" class="el-menu-vertical-demo">
            <div v-for="menu in menuList">
                <el-menu-item v-if="!menu.children" class="menuTitle" :index="menu.menuid"
                    @click="openChild(menu.routerurl, menu.menuname)">
                    <img style="width: 18px; height: 18px;" :src="loadTitleIconHover(menu.icon)"></img>
                    <span style="margin-left: 20px;">{{ menu.menuname }}</span>
                </el-menu-item>
                <el-sub-menu v-else :index="menu.menuid" class="menuTitle1">
                    <template #title>
                        <img style="width: 18px; height: 18px;" :src="loadTitleIconHover(menu.icon)" fit="fill"></img>
                        <span style="margin-left: 20px;">{{ menu.menuname }}</span>
                    </template>
                    <el-menu-item v-for="(child, index) in menu.children" :index="child.menuid"
                        @click="openChild(child.routerurl, child.menuname)">
                        <el-icon>
                            <Document />
                        </el-icon>
                        <span style="margin-left: 10px;">{{ child.menuname }}</span>
                    </el-menu-item>
                </el-sub-menu>
            </div>
        </el-menu>
    </el-aside>
</template>
<style scoped lang="scss">
.el-aside {
    height: 100vh;
    width: auto;
    background-color: #010c17;
}

.logo {
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    height: 60px;
    white-space: nowrap;
    font-size: 20px;
    color: white;
    line-height: 60px;
    background-color: #010c17;
    position: relative;
    top: 0;
}

.el-menu {
    border-right: none;
    width: 200px;

    /* 当侧边栏收缩时，左菜单标题隐藏 */
    &.el-menu--collapse {
        width: 63px;
    }
}

:deep(.el-menu--inline) {
    background-color: #010c17 !important;
}

.el-menu-vertical-demo {
    height: calc(100vh - 60px);
    background-color: #010c17;
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 230px;
    min-height: 400px;
}

:deep(.el-icon) {
    font-size: 1em;
}

.titleIcon {
    font-size: 1.8em;
}

.menuTitle {
    font-size: 16px !important;
    font-weight: bold !important;
    color: #a6aaae;

    &.is-active,
    &.is-active:hover {
        color: white;
        background-color: #267bfc;
        border-radius: 15px;
        margin: 0 10px 0 0;
    }
}

.menuTitle:hover {
    color: white;
    background-color: #021529;
}

.menuTitle1,
.menuTitle {
    .hover-img {
        display: none;
    }

    &:hover {

        .default-img {
            display: none;
        }

        .hover-img {
            display: block;
        }
    }
}

.el-menu-item {
    font-size: 14px;
    background-color: #010c17;
    color: #a6aaae;
    border-radius: 15px;

    &.menuTitle {
        margin: 0 10px 0 10px;
        padding-left: 15px !important;
    }
}

.el-menu-item:hover {
    color: white;
    background-color: #021529;

    &.menuTitle {
        margin: 0 10px 0 10px;
        padding-left: 15px !important;
    }
}

:deep(.el-sub-menu__title) {
    font-size: 16px !important;
    font-weight: bold !important;
    color: #a6aaae;
    padding-left: 25px !important;
}

:deep(.el-sub-menu__title:hover) {
    color: white;
    background-color: #021529;
}

//菜单选中样式
.el-menu>.is-active {
    color: white;
    background-color: #267bfc;
    border-radius: 15px;
}

.el-menu--inline>.el-menu-item {
    border-radius: 15px;
    margin: 0 10px 0 10px;
}

:global(.el-menu--popup) {
    background-color: #010c17 !important;
    padding: 15px;
}

:deep(.is-active>.el-sub-menu__title) {
    color: white !important;
    background-color: #021529;
}
</style>