<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { request } from '@/utils/request-login';

const loading = ref(false);
const list = ref<any[]>([]);
const total = ref(0);

const queryForm = ref({
  title: '',
  businessType: null as number | null,
  status: null as number | null,
});

const page = ref({
  current: 1,
  size: 10,
});

const fetchList = async () => {
  loading.value = true;
  try {
    const res = await request.get('/ht/oper-log/list', {
      params: {
        current: page.value.current,
        size: page.value.size,
        title: queryForm.value.title || undefined,
        businessType: queryForm.value.businessType ?? undefined,
        status: queryForm.value.status ?? undefined,
      },
    });
    if (res.data && res.data.code === 200) {
      const data = res.data.data || {};
      list.value = data.records || [];
      total.value = data.total || 0;
    }
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchList();
});

const handleQuery = () => {
  page.value.current = 1;
  fetchList();
};

const handleReset = () => {
  queryForm.value.title = '';
  queryForm.value.businessType = null;
  queryForm.value.status = null;
  page.value.current = 1;
  fetchList();
};

const handleSizeChange = (size: number) => {
  page.value.size = size;
  page.value.current = 1;
  fetchList();
};

const handleCurrentChange = (current: number) => {
  page.value.current = current;
  fetchList();
};

const businessTypeMap: Record<number, string> = {
  0: '其它',
  1: '新增',
  2: '修改',
  3: '删除',
  4: '授权',
  5: '导出',
  6: '导入',
};
</script>

<template>
  <div class="page-wrapper">
    <el-card class="search-card">
      <template #header><span>操作日志查询</span></template>
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="模块标题">
          <el-input v-model="queryForm.title" placeholder="请输入模块标题" clearable />
        </el-form-item>
        <el-form-item label="业务类型">
          <el-select v-model="queryForm.businessType" placeholder="全部" clearable>
            <el-option v-for="(v, k) in businessTypeMap" :key="k" :label="v" :value="Number(k)" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="queryForm.status" placeholder="全部" clearable>
            <el-option label="正常" :value="0" />
            <el-option label="异常" :value="1" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <template #header><span>操作日志</span></template>
      <el-table :data="list" v-loading="loading" border>
        <el-table-column prop="operId" label="日志ID" width="90" />
        <el-table-column prop="title" label="模块标题" min-width="120" />
        <el-table-column prop="businessType" label="业务类型" width="90">
          <template #default="{ row }">
            {{ businessTypeMap[row.businessType] ?? row.businessType }}
          </template>
        </el-table-column>
        <el-table-column prop="operName" label="操作人员" width="110" />
        <el-table-column prop="operUrl" label="请求地址" min-width="180" show-overflow-tooltip />
        <el-table-column prop="requestMethod" label="请求方式" width="90" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag v-if="row.status === 0" type="success">正常</el-tag>
            <el-tag v-else type="danger">异常</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="operTime" label="操作时间" width="180" />
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total"
          v-model:current-page="page.current" v-model:page-size="page.size" @size-change="handleSizeChange"
          @current-change="handleCurrentChange" :page-sizes="[10, 20, 50, 100]" />
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.page-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
}

.search-card {
  flex: 0 0 auto;
}

.table-card {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
}

.pagination-wrapper {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
}
</style>
