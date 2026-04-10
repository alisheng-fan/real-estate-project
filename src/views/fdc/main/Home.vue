<script setup lang="ts">
import LeftMenu from '@/views/fdc/main/LeftMenu.vue'
import Header from '@/views/fdc/main/Header.vue'
import { nextTick, onMounted, ref, watch } from 'vue'
import { useTokenStore } from "@/store/myToken";
import { request } from '@/utils/request-system';
import { ElMessage } from 'element-plus';
import { useRouter, useRoute, RouterView } from 'vue-router';
const store = useTokenStore();
const route = useRoute()
const router = useRouter();

import { loadComponent } from '@/utils/loadComponent';

onMounted(async () => {
  await nextTick();
})

//监听左侧树菜单变化（等待初始化完成后再监听）
watch(() => store.fdcTabIndexObject, (newValue) => {
  if (newValue != null) {
    handleNodeClick(newValue)
  }
})

// 点击树形节点处理逻辑
const handleNodeClick = (data) => {
  // 1. 检查该节点对应的Tab是否已存在
  const existTab = tabList.value.find(tab => tab.id === data.id)

  if (existTab) {
    // 存在则切换到该Tab
    activeTab.value = data.id
  } else {
    // 不存在则创建新Tab
    tabList.value.push({
      id: data.id,
      label: data.label,
      component: data.component
    })
    activeTab.value = data.id
  }
}

// Tab页相关状态
const activeTab = ref('主页') // 当前激活的Tab
const tabList = ref([])   // Tab页列表

// 关闭Tab页处理逻辑
const handleTabRemove = (tabId) => {
  // 1. 找到要关闭的Tab索引
  const tabIndex = tabList.value.findIndex(tab => tab.id === tabId)

  // 2. 删除该Tab
  tabList.value.splice(tabIndex, 1)

  // 3. 如果关闭的是当前激活的Tab，切换到最后一个/第一个Tab
  if (activeTab.value === tabId) {
    if (tabList.value.length > 0) {
      // 切换到前一个Tab（如果存在），否则切换到第一个
      activeTab.value = tabList.value[Math.max(tabIndex - 1, 0)].id
    } else {
      activeTab.value = ''
    }
  }
}

// Tab切换事件（可选，可用于额外逻辑）
const handleTabChange = (tabId) => {
  activeTab.value = tabId
}
</script>
<template>
  <el-container style="height:100vh;display: flex;flex-direction: column;">
    <el-header>
      <Header></Header>
    </el-header>
    <el-container style="height:calc(100vh - 70px)">
      <el-splitter>
        <el-splitter-panel size="320px" height="100%">
          <LeftMenu></LeftMenu>
        </el-splitter-panel>
        <el-splitter-panel>
          <el-main style="height:100%">
            <el-tabs v-model="activeTab" type="card" closable @tab-remove="handleTabRemove"
              @tab-change="handleTabChange">
              <el-tab-pane :closable="false" key="主页" label="主页" name="主页">
                <component :is="loadComponent('@/views/fdc/FirstPage.vue')" />
              </el-tab-pane>
              <el-tab-pane v-for="item in tabList" :key="item.id" :label="item.label" :name="item.id"
                :closable="item.title != '首页'">
                <!-- 使用动态组件渲染对应内容 -->
                <component :is="loadComponent(item.component)" />
              </el-tab-pane>
            </el-tabs>
          </el-main>
        </el-splitter-panel>
      </el-splitter>
    </el-container>
  </el-container>
</template>
<style scoped lang="scss">
.el-header {
  height: 70px;
  padding: 0;
}

.el-tabs {
  height: 100%;

  .el-tab-pane {
    height: 100%;
  }
}
</style>
