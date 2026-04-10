<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { request } from '@/utils/request-login';
import { usePermission } from '@/hooks/usePermission';

const { hasPerm } = usePermission();

const loading = ref(false);
const list = ref<any[]>([]);
const total = ref(0);

const queryForm = ref({
  dictName: '',
  dictType: '',
  status: '',
});

const page = ref({
  current: 1,
  size: 10,
});

const dialogVisible = ref(false);
const dialogTitle = ref('新增字典类型');
const isEdit = ref(false);

const formModel = ref<any>({
  dictId: null,
  dictName: '',
  dictType: '',
  status: '0',
  remark: '',
});

const fetchList = async () => {
  loading.value = true;
  try {
    const res = await request.get('/ht/dict-type/page', {
      params: {
        current: page.value.current,
        size: page.value.size,
        dictName: queryForm.value.dictName || undefined,
        dictType: queryForm.value.dictType || undefined,
        status: queryForm.value.status || undefined,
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
  queryForm.value.dictName = '';
  queryForm.value.dictType = '';
  queryForm.value.status = '';
  page.value.current = 1;
  fetchList();
};

const handleAdd = () => {
  isEdit.value = false;
  dialogTitle.value = '新增字典类型';
  formModel.value = {
    dictId: null,
    dictName: '',
    dictType: '',
    status: '0',
    remark: '',
  };
  dialogVisible.value = true;
};

const handleEdit = (row: any) => {
  isEdit.value = true;
  dialogTitle.value = '编辑字典类型';
  formModel.value = {
    dictId: row.dictId,
    dictName: row.dictName,
    dictType: row.dictType,
    status: row.status ?? '0',
    remark: row.remark ?? '',
  };
  dialogVisible.value = true;
};

const submitForm = async () => {
  try {
    if (isEdit.value) {
      await request.put('/ht/dict-type', formModel.value);
    } else {
      await request.post('/ht/dict-type', formModel.value);
    }
    ElMessage.success('操作成功');
    dialogVisible.value = false;
    fetchList();
  } catch (e) {
    console.error(e);
  }
};

const handleDelete = async (row: any) => {
  await ElMessageBox.confirm('是否确认删除该字典类型？', '提示', { type: 'warning' });
  await request.delete(`/ht/dict-type/${row.dictId}`);
  ElMessage.success('删除成功');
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
</script>

<template>
  <div class="page-wrapper">
    <el-card class="search-card">
      <template #header><span>字典类型查询</span></template>
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="字典名称">
          <el-input v-model="queryForm.dictName" placeholder="请输入字典名称" clearable />
        </el-form-item>
        <el-form-item label="字典类型">
          <el-input v-model="queryForm.dictType" placeholder="请输入字典类型" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="queryForm.status" placeholder="全部" clearable>
            <el-option label="正常" value="0" />
            <el-option label="停用" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button v-if="hasPerm('system:dict:add')" type="success" @click="handleAdd">新增</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <template #header><span>字典类型管理</span></template>
      <el-table :data="list" v-loading="loading" border>
        <el-table-column prop="dictId" label="字典ID" width="100" />
        <el-table-column prop="dictName" label="字典名称" min-width="140" />
        <el-table-column prop="dictType" label="字典类型" min-width="140" />
        <el-table-column prop="status" label="状态" width="90">
          <template #default="{ row }">
            <el-tag v-if="row.status === '0'" type="success">正常</el-tag>
            <el-tag v-else type="info">停用</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="160" show-overflow-tooltip />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button v-if="hasPerm('system:dict:edit')" type="primary" link @click="handleEdit(row)">编辑</el-button>
            <el-button v-if="hasPerm('system:dict:remove')" type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="total"
          v-model:current-page="page.current" v-model:page-size="page.size" @size-change="handleSizeChange"
          @current-change="handleCurrentChange" :page-sizes="[10, 20, 50, 100]" />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="480px">
      <el-form :model="formModel" label-width="100px">
        <el-form-item label="字典名称">
          <el-input v-model="formModel.dictName" placeholder="请输入字典名称" />
        </el-form-item>
        <el-form-item label="字典类型">
          <el-input v-model="formModel.dictType" placeholder="请输入字典类型（唯一）" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="formModel.status">
            <el-radio value="0">正常</el-radio>
            <el-radio value="1">停用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="formModel.remark" type="textarea" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button v-if="hasPerm(isEdit ? 'system:dict:edit' : 'system:dict:add')" type="primary" @click="submitForm">确
          定</el-button>
      </template>
    </el-dialog>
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
