<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { reqGetMenuListPage, reqAddMenu, reqGetMenuFromId, reqEditMenu, reqDeleteMenu } from '@/store/api/system-api';
import { usePermission } from '@/hooks/usePermission';
import { Search, Plus, Edit, Delete, Avatar } from '@element-plus/icons-vue'
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore()
const tableData = ref([]);
const tableColumns = ref([
  {
    label: '选择',
    prop: '',
    width: '80',
    fixed: true,
  },
  {
    label: '序号',
    prop: '',
    width: '80',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
      if (column.label = this.label) {
        return index += (current.value - 1) * size.value + 1;
      }
    }
  },
  {
    label: '菜单名称',
    prop: 'menuName',
    width: '150'
  },
  {
    label: '父菜单ID',
    prop: 'parentId',
    width: '150'
  },
  {
    label: '显示顺序',
    prop: 'orderNum',
    width: '150'
  },
  {
    label: '路由地址（前端）',
    prop: 'path',
    width: '150'
  },
  {
    label: '组件路径（前端）',
    prop: 'component',
    width: '150'
  },
  {
    label: '菜单类型',
    prop: 'menuType',
    width: '150'
  },
  {
    label: '是否显示',
    prop: 'visible',
    width: '150'
  },
  {
    label: '权限标识',
    prop: 'perms',
    width: '150'
  },
  {
    label: '菜单图标',
    prop: 'icon',
    width: '150'
  },
  {
    label: '状态',
    prop: 'isvalid',
    width: '150'
  },
])

const current = ref(1);//页签
const size = ref(10);//每页数量
const total = ref(0);//总数
const menuname = ref('')//菜单名称
const loading = ref(false);

onMounted(() => {
  queryData();
});

const queryData = async () => {
  loading.value = true;
  try {
    const res = await reqGetMenuListPage("?current=" + current.value + "&size=" + size.value + "&menuname=" + menuname.value);
    if (res.data && res.data.code === 200) {
      const list = res.data.data.records || [];
      tableData.value = list;
      total.value = res.data.data.total;
    }
  } finally {
    loading.value = false;
  }
};

const onCurrentChange = (thispage) => {
  current.value = thispage;
  queryData();
}

const dialogVisible = ref(false)
const dialogTitle = ref('');
const formModel = ref({
  menuId: '',
  menuName: "",
  parentId: 0,
  orderNum: 0,
  path: "",
  component: "",
  menuType: "",
  visible: 1,
  perms: "",
  icon: "",
  isvalid: 1,
  createDate: "",
  createuserid: store.currentUser.userId
})
const resetFormModel = ref(JSON.parse(JSON.stringify(formModel.value)))//重置表单数据
const ruleFormRef = ref(null);
const rules = ref({
  menuName: [
    { required: true, message: '菜单名称不能为空', trigger: 'blur' }
  ],
  menuType: [
    { required: true, message: '请选择菜单类型', trigger: 'blur' }
  ],
})
const radioMenuId = ref('');
const saveType = ref('');
//新增或编辑
const showInfo = (type: string) => {
  formModel.value = JSON.parse(JSON.stringify(resetFormModel.value));
  if (ruleFormRef.value) {
    ruleFormRef.value.resetFields();//重置验证
  }
  saveType.value = type;
  if (radioMenuId.value == '' && type == 'edit') {
    ElMessage.warning('请选择菜单')
    return;
  }

  if (type == 'add') {
    dialogTitle.value = '添加菜单'
    dialogVisible.value = true;
  } else {
    dialogTitle.value = '编辑菜单'
    dialogVisible.value = true;
    loadMenuData();
  }
};

//加载menu数据
const loadMenuData = async () => {
  try {
    const res = await reqGetMenuFromId(radioMenuId.value);
    formModel.value = res.data.data;
  } catch {
    ElMessage.success('加载失败');
  }
}

//删除
const deleteInfo = async () => {
  await ElMessageBox.confirm('是否确认删除菜单？', '提示', { type: 'warning' });
  try {
    await reqDeleteMenu(radioMenuId.value);
    ElMessage.success('删除成功');
    queryData();
  } catch (e) {
    console.error(e);
  }
}

//保存
const submitMenu = async () => {
  if (!ruleFormRef.value) {
    return;
  }
  ruleFormRef.value.validate(async (valid) => {  // 注意：此时使用的是 ruleFormRef.value，而仅写 ruleFormRef 是拿不到值且会报错的;
    if (valid) {   // 注意：只有当所有的规则都满足后，此时的 valid 的值才为 true，才能执行下面的值;
      try {
        if (saveType.value == 'add') {
          await reqAddMenu(formModel.value);
        } else {
          await reqEditMenu(radioMenuId.value, formModel.value);
        }
        ElMessage.success('操作成功');
        dialogVisible.value = false;
        queryData();
      } catch (e) {
        console.error(e);
      }
    } else {
      console.log('error submit!')
      return false
    }
  })
}
</script>

<template>
  <div class="page-wrapper">
    <el-card class="toolbar-card">
      <template #header><span>菜单管理</span></template>
      <!-- <el-row>
        <el-col :span="24">菜单名称：<el-input placeholder="" v-model="menuname" style="width:200px"
            clearable></el-input><el-button :icon="Search" type="primary" style="margin-left: 20px;"
            @click="queryData">搜索</el-button><el-button :icon="Plus" type="success" style="margin-left: 20px;"
            @click="showInfo('add', '')">添加</el-button></el-col>
      </el-row> -->

      <el-row>
        <el-col :span="24">菜单名称：<el-input placeholder="" v-model="menuname" style="width:200px" clearable></el-input>
          <el-button :icon="Search" type="info" style="margin-left: 20px;" @click="queryData">搜索</el-button></el-col>
      </el-row>
      <el-row style="margin-top: 10px;">
        <el-col :span="24">
          <el-button :icon="Plus" type="info" style="margin-left: 20px;"
            @click="showInfo('add')">添加</el-button><el-button :icon="Edit" type="info" style="margin-left: 20px;"
            @click="showInfo('edit')">修改</el-button><el-button :icon="Delete" type="info" style="margin-left: 20px;"
            @click="deleteInfo">删除</el-button>
        </el-col>
      </el-row>
    </el-card>

    <el-card class="tree-card">
      <div style="height:100%;display: flex;flex-direction: column;">
        <div style="flex-grow: 1;height:0">
          <el-table class="eltableStyle" :data="tableData" v-loading="loading">
            <template v-for="column in tableColumns">
              <el-table-column :prop="column.prop" :label="column.label" :width="column.width"
                :formatter="column.formatter" :fixed="column.fixed">
                <template #default="scope">
                  <div v-if="column.label == '选择'">
                    <el-radio v-model="radioMenuId" :label="scope.row.menuId">{{ }}</el-radio>
                  </div>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </div>
        <div class="pageDiv">
          <el-pagination v-model:current-page="current" v-model:page-size="size" background
            layout="total, prev, pager, next" :total="total" prev-text="上一页" next-text="下一页"
            @current-change="onCurrentChange" />
        </div>
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="560px">
      <el-form :model="formModel" label-width="100px" :rules="rules" ref="ruleFormRef">
        <el-form-item label="菜单名称" prop="menuName">
          <el-input v-model="formModel.menuName" placeholder="请输入菜单名称" />
        </el-form-item>
        <el-form-item label="父菜单ID">
          <el-input v-model="formModel.parentId" />
        </el-form-item>
        <el-form-item label="显示顺序">
          <el-input-number v-model="formModel.orderNum" :min="0" />
        </el-form-item>
        <el-form-item label="路由地址">
          <el-input v-model="formModel.path" placeholder="如 /ht/user" />
        </el-form-item>
        <el-form-item label="组件路径">
          <el-input v-model="formModel.component" placeholder="如 views/ht/system/user" />
        </el-form-item>
        <el-form-item label="菜单类型" prop="menuType">
          <el-radio-group v-model="formModel.menuType">
            <el-radio value="M">目录</el-radio>
            <el-radio value="C">菜单</el-radio>
            <el-radio value="F">按钮</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否显示">
          <el-switch v-model="formModel.visible" :active-value="1" :inactive-value="0" />
        </el-form-item>
        <el-form-item label="权限标识">
          <el-input v-model="formModel.perms" placeholder="如 system:user:list" />
        </el-form-item>
        <el-form-item label="菜单图标">
          <el-input v-model="formModel.icon" placeholder="如 Document" />
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="formModel.isvalid" :active-value="1" :inactive-value="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitMenu">确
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

.toolbar-card {
  flex: 0 0 auto;
}

.tree-card {
  flex: 1 1 auto;
  overflow: auto;
}
</style>
