<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import {
  reqGetRoleListPage, reqAddRole, reqEditRole, reqGetRoleFromId, reqDeleteRole, reqGetListByType,
  reqGetUserFromRoleId, reqGetUserPageById, reqAddUserRole, reqDelUserRole, reqGetMenuList, reqEditRoleMenus, reqGetMenuListByRoleId
} from '@/store/api/system-api';
import { usePermission } from '@/hooks/usePermission';
import { Search, Plus, Edit, Delete, Avatar, Close, Check } from '@element-plus/icons-vue'
import { useTokenStore } from "@/store/myToken";
import qs from 'qs';
const store = useTokenStore()

const tableData = ref([]);
const tableColumns = ref([
  {
    label: '选择',
    prop: '',
    width: '5%',
    fixed: true,
  },
  {
    label: '序号',
    prop: '',
    width: '5%',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
      if (column.label = this.label) {
        return index += (current.value - 1) * size.value + 1;
      }
    }
  },
  {
    label: '角色名称',
    prop: 'roleName',
    width: '20%'
  },
  {
    label: '角色类型',
    prop: 'roleKey',
    width: '15%'
  },
  {
    label: '配置菜单',
    prop: '',
    width: '15%'
  },
])

const current = ref(1);//页签
const size = ref(10);//每页数量
const total = ref(0);//总数
const loading = ref(false);
const orgTypeList = ref([]);//虚拟组织
onMounted(async () => {
  //获取组织行业类别
  let res = await reqGetListByType('?category=组织行业类别');
  if (res.data && res.data.code === 200) {
    orgTypeList.value = res.data.data || [];
  }

  queryData();
});

const rolename = ref("");//角色名称
const role_key = ref("请选择");//角色类型
const queryData = async () => {
  loading.value = true;
  try {
    let paramsUrl = "?current=" + current.value + "&size=" + size.value + "&roleName=" + rolename.value;
    if (role_key.value != '请选择') {
      paramsUrl += '&roleKey=' + role_key.value;
    }
    const res = await reqGetRoleListPage(paramsUrl);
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
  rowno: '',//排序
  roleId: '',
  dataScope: '请选择',
  roleName: '',
  virtualOrgType: '请选择',
  roleKey: 'user',
  remark: '',
  isAdmin: 0,
  isValid: 1,
  createuserId: ''
})
const dataScopeList = ref([
  {
    key: 1,
    label: '全部',
  },
  {
    key: 2,
    label: '自定义',
  },
  {
    key: 3,
    label: '本部门',
  },
  {
    key: 4,
    label: '仅本人',
  }
])
const resetFormModel = ref(JSON.parse(JSON.stringify(formModel.value)))//重置表单数据
const ruleFormRef = ref(null);
const rules = ref({
  roleName: [
    { required: true, message: '角色名称不能为空', trigger: 'blur' }
  ],
  // roleKey: [
  //   {
  //     required: true, message: '请选择角色类型', trigger: 'change', validator: function (rule: any, value: any, callback: any) {
  //       if (value === '请选择') {
  //         callback(new Error('请选择角色类型'))
  //       } else {
  //         callback()
  //       }
  //     }
  //   }
  // ],
})

const saveType = ref('');//保存还是编辑
//新增或编辑
const showInfo = (type: string) => {
  formModel.value = JSON.parse(JSON.stringify(resetFormModel.value));
  if (ruleFormRef.value) {
    ruleFormRef.value.resetFields();//重置验证
  }
  saveType.value = type;
  if (type == 'edit' && radioRoleId.value == '') {
    ElMessage.warning('请先选择角色');
    return;
  }

  dialogVisible.value = true;
  if (type == 'add') {
    dialogTitle.value = '添加角色'
  } else {
    dialogTitle.value = '修改角色'
    loadRoleData();
  }
};

//加载role数据
const loadRoleData = async () => {
  try {
    const res = await reqGetRoleFromId(radioRoleId.value);
    formModel.value = res.data.data;
    formModel.value.dataScope = formModel.value.dataScope == '' || formModel.value.dataScope == null ? '请选择' : formModel.value.dataScope;
    formModel.value.virtualOrgType = formModel.value.virtualOrgType == '' || formModel.value.virtualOrgType == null ? '请选择' : String(formModel.value.virtualOrgType);
  } catch {
    ElMessage.success('加载失败');
  }
}

//删除
const deleteInfo = async (row: any) => {
  if (radioRoleId.value == '') {
    ElMessage.warning("请选择角色")
  }
  await ElMessageBox.confirm('是否确认删除角色？', '提示', { type: 'warning' });
  try {
    await reqDeleteRole(radioRoleId.value);
    ElMessage.success('删除成功');
    queryData();
  } catch (e) {
    console.error(e);
  }
}

//保存
const submitRole = async () => {
  if (!ruleFormRef.value) {
    return;
  }
  ruleFormRef.value.validate(async (valid) => {  // 注意：此时使用的是 ruleFormRef.value，而仅写 ruleFormRef 是拿不到值且会报错的;
    if (valid) {   // 注意：只有当所有的规则都满足后，此时的 valid 的值才为 true，才能执行下面的值;
      try {
        formModel.value.dataScope = formModel.value.dataScope == '请选择' ? '' : formModel.value.dataScope;
        formModel.value.virtualOrgType = formModel.value.virtualOrgType == '请选择' ? '' : formModel.value.virtualOrgType;
        formModel.value.createuserId = String(store.currentUser.userId);
        if (saveType.value == 'add') {
          await reqAddRole(formModel.value);
        } else {
          await reqEditRole(radioRoleId.value, formModel.value);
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

const radioRoleId = ref("");//选中的角色
const roleTypeList = ref([
  {
    key: 'user',
    label: '普通角色'
  },
  {
    key: 'admin',
    label: '管理员'
  },
])//角色类型

const dialogVisibleRoleUser = ref(false);
const dialogTitleRoleUser = ref("");

//打开分配用户dialog
const showUserDialog = async () => {
  if (radioRoleId.value == '') {
    ElMessage.warning("请选择角色");
    return;
  }
  let roleName = "";
  try {
    const res = await reqGetRoleFromId(radioRoleId.value);
    roleName = res.data.data.roleName;
  } catch {
    ElMessage.success('加载失败');
  }
  dialogTitleRoleUser.value = '角色分配' + '-' + roleName;
  dialogVisibleRoleUser.value = true;
  queryUserRoleData();
}

const tableDataUserRole = ref([]);
const tableColumnsUserRole = ref([
  {
    label: '序号',
    prop: '',
    width: '8%',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
      if (column.label = this.label) {
        return index += (current.value - 1) * size.value + 1;
      }
    }
  },
  {
    label: 'ID',
    prop: 'userId',
    width: '15%'
  },
  {
    label: '账号',
    prop: 'loginname',
    width: '15%'
  },
  {
    label: '姓名',
    prop: 'name',
    width: '15%'
  },
])

const currentUserRole = ref(1);//页签
const sizeUserRole = ref(10);//每页数量
const totalUserRole = ref(0);//总数

//已分配用户分页
const onCurrentChangeUserRole = (thispage) => {
  currentUserRole.value = thispage;
  queryUserRoleData();
}
//已分配用户分页每页数据大小
const handleSizeChangeUserRole = (val) => {
  sizeUserRole.value = val;
  queryUserRoleData();
}

const userRoleSearch = ref({
  userNameSearch: ''
})//已分配角色用户列表查询项
const selecttionUserRoleList = ref([]);//选中的已分配用户
const handleSelectionChange = (val) => {
  selecttionUserRoleList.value = val;
}

//初始化已分配用户角色列表
const queryUserRoleData = async () => {
  try {
    let paramsUrl = "?current=" + currentUserRole.value + "&size=" + sizeUserRole.value + "&id=" + radioRoleId.value + '&name=' + userRoleSearch.value.userNameSearch;
    const res = await reqGetUserFromRoleId(paramsUrl);
    if (res.data && res.data.code === 200) {
      const list = res.data.data.records || [];
      tableDataUserRole.value = list;
      totalUserRole.value = res.data.data.total;
    }
  } catch (e) {
    console.log(e);
  }
}

const dialogVisibleUser = ref(false);//选择用户
const userSearch = ref({
  userNameSearch: '',
  loginNameSearch: ''
})//未分配角色用户列表查询项

const tableDataUser = ref([]);
const tableColumnsUser = ref([
  {
    label: '序号',
    prop: '',
    width: '8%',
    fixed: true,
    formatter: function (row, column, cellValue, index) {
      if (column.label = this.label) {
        return index += (current.value - 1) * size.value + 1;
      }
    }
  },
  {
    label: 'ID',
    prop: 'userId',
    width: '15%'
  },
  {
    label: '账号',
    prop: 'loginname',
    width: '15%'
  },
  {
    label: '姓名',
    prop: 'name',
    width: '15%'
  },
])

const currentUser = ref(1);//页签
const sizeUser = ref(10);//每页数量
const totalUser = ref(0);//总数

//未分配用户分页
const onCurrentChangeUser = (thispage) => {
  currentUser.value = thispage;
  queryUserData();
}
//未分配用户分页每页数据大小
const handleSizeChangeUser = (val) => {
  sizeUser.value = val;
  queryUserData();
}

const selecttionUserList = ref([]);//选中的未分配用户
const handleSelectionChangeUser = (val) => {
  selecttionUserList.value = val;
}

//初始化未分配用户角色列表
const queryUserData = async () => {
  try {
    let paramsUrl = "?current=" + currentUser.value + "&size=" + sizeUser.value + "&id=" + radioRoleId.value + '&name=' + userSearch.value.userNameSearch + '&loginname=' + userSearch.value.loginNameSearch;
    const res = await reqGetUserPageById(paramsUrl);
    if (res.data && res.data.code === 200) {
      const list = res.data.data.records || [];
      tableDataUser.value = list;
      totalUser.value = res.data.data.total;
    }
  } catch (e) {
    console.log(e);
  }
}

//添加用户
const addUserInfo = () => {
  dialogVisibleUser.value = true;
  queryUserData();
}

//删除选中的用户
const deleteUserByRole = async () => {
  if (selecttionUserRoleList.value.length == 0) {
    ElMessage.warning('请选择用户');
    return;
  }
  try {
    let ids = [];
    for (let i = 0; i < selecttionUserRoleList.value.length; i++) {
      ids.push(selecttionUserRoleList.value[i]["userId"]);
    }

    const roleid = radioRoleId.value;
    const userids = ids.join(',').toString();
    await reqDelUserRole(qs.stringify({ roleid, userids }));
    ElMessage.success('操作成功');
    queryUserRoleData();
  } catch (e) {
    console.error(e);
  }
}

//保存用户
const saveUserInfo = async () => {
  if (selecttionUserList.value.length == 0) {
    ElMessage.warning('请选择用户');
    return;
  }
  try {
    let ids = [];
    for (let i = 0; i < selecttionUserList.value.length; i++) {
      ids.push(selecttionUserList.value[i]["userId"]);
    }
    const roleid = radioRoleId.value;
    const userids = ids.join(',').toString();
    await reqAddUserRole(qs.stringify({ roleid, userids }));
    ElMessage.success('操作成功');
    dialogVisibleUser.value = false;
    queryUserRoleData();
  } catch (e) {
    console.error(e);
  }
}

const dialogVisibleMenu = ref(false);
const menuSearch = ref({
  menuName: ''
})
const menuTreeData = ref([])//菜单树
const defaultProps = ref({
  children: 'children',
  label: 'label',
})

const roleId = ref("");//角色ID
//配置菜单
const showMenuInfo = async (row) => {
  roleId.value = row.roleId;
  dialogVisibleMenu.value = true;
  queryMenuData();
}

const checkedKeys = ref([]);//默认选中的key集合
//菜单查询
const queryMenuData = async () => {
  //加载所有菜单和按钮
  const res = await reqGetMenuList('0');
  if (res.data && res.data.code === 200) {
    let items = res.data.data || []
    let itemMap = [];
    let treeData = [];
    items.forEach(item => {
      itemMap[item.menuId] = {
        ...item,
        label: item.menuName,
        id: item.menuId,
        children: []
      }
    })

    //遍历json数组将其转换成树
    items.forEach(item => {
      const node = itemMap[item.menuId];
      if (item.parentId === 0 || item.parentId === null) {
        //根节点直接加入
        treeData.push(node);
      } else {
        //子节点加入父节点children中
        if (itemMap[item.parentId]) {
          itemMap[item.parentId].children.push(node);
        }
      }
    })

    menuTreeData.value = treeData;
  }

  //加载已分配菜单
  const resCheck = await reqGetMenuListByRoleId("?roleId=" + roleId.value);
  if (resCheck.data && resCheck.data.code === 200) {
    let checkData = resCheck.data.data;
    let menuCheckList = [];
    for (let i = 0; i < checkData.length; i++) {
      menuCheckList.push(checkData[i]["menuId"]);
    }
    checkedKeys.value = menuCheckList;
  }
}

const treeRef = ref(null)
//保存菜单
const saveMenuInfo = async () => {
  const checkedNodes = treeRef.value.getCheckedNodes();
  if (checkedNodes.length == 0) {
    ElMessage.warning('请选择菜单');
    return;
  }

  try {
    let menuIdList = [];
    for (let i = 0; i < checkedNodes.length; i++) {
      menuIdList.push(checkedNodes[i]["menuId"].toString());
    }
    const roleid = roleId.value;
    const menuIds = menuIdList.join(',').toString();
    await reqEditRoleMenus(qs.stringify({ roleid, menuIds }));
    ElMessage.success('操作成功');
    dialogVisibleMenu.value = false;
  } catch (e) {
    console.error(e);
  }
}


</script>

<template>
  <div class="page-wrapper">
    <el-card class="toolbar-card">
      <template #header><span>角色管理</span></template>
      <div>
        <el-row>
          <el-col :span="24">角色名称：<el-input placeholder="" v-model="rolename" style="width:200px" clearable></el-input>
            <label style="margin-left: 20px;">角色类型：</label> <el-select v-model="role_key" placeholder=""
              style="width:200px">
              <el-option label="请选择" value="请选择">请选择</el-option>
              <el-option v-for="item in roleTypeList" :key="item.key" :label="item.label" :value="item.key"></el-option>
            </el-select><el-button :icon="Search" type="info" style="margin-left: 20px;"
              @click="queryData">搜索</el-button></el-col>
        </el-row>
        <el-row style="margin-top: 10px;">
          <el-col :span="24">
            <el-button :icon="Plus" type="info" style="margin-left: 20px;"
              @click="showInfo('add')">添加</el-button><el-button :icon="Edit" type="info" style="margin-left: 20px;"
              @click="showInfo('edit')">修改</el-button><el-button :icon="Delete" type="info" style="margin-left: 20px;"
              @click="deleteInfo">删除</el-button><el-button :icon="Avatar" type="info" style="margin-left: 20px;"
              @click="showUserDialog">分配用户</el-button>
          </el-col>
        </el-row>
      </div>
    </el-card>

    <el-card class="tree-card">
      <div style="height:100%;display: flex;flex-direction: column;">
        <div style="flex-grow: 1;height:0">
          <el-table class="eltableStyle" :data="tableData" v-loading="loading">
            <template v-for="column in tableColumns">
              <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
                :formatter="column.formatter" :fixed="column.fixed">
                <template #default="scope">
                  <div v-if="column.label == '选择'">
                    <el-radio v-model="radioRoleId" :label="scope.row.roleId">{{ }}</el-radio>
                  </div>
                  <div v-if="column.label == '配置菜单'">
                    <a style="color:#3e89c0;display:block;cursor: pointer;" @click="showMenuInfo(scope.row)">配置菜单</a>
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
  </div>

  <el-dialog v-model="dialogVisible" :title="dialogTitle" width="560px">
    <el-form :model="formModel" label-width="100px" :rules="rules" ref="ruleFormRef">
      <el-form-item label="角色名称" prop="roleName">
        <el-input v-model="formModel.roleName" placeholder="请输入角色名称" />
      </el-form-item>
      <el-form-item label="排序" prop="rowno">
        <el-input v-model="formModel.rowno" placeholder="" :formatter="(value) => value.replace(/[^0-9]/g, '')"
          :parser="(value) => value.replace(/\$\s?|(,*)/g, '')" />
      </el-form-item>
      <el-form-item label="数据范围" prop="dataScope">
        <el-select v-model="formModel.dataScope" placeholder="" style="width:200px">
          <el-option label="请选择" value="请选择">请选择</el-option>
          <el-option v-for="item in dataScopeList" :key="item.key" :label="item.label" :value="item.key"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="虚拟组织" prop="virtualOrgType">
        <el-select v-model="formModel.virtualOrgType" placeholder="" style="width:200px">
          <el-option label="请选择" value="请选择">请选择</el-option>
          <el-option v-for="item in orgTypeList" :key="item.codekey" :label="item.codevalue"
            :value="item.codekey"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="角色类型" prop="roleKey">
        <el-select v-model="formModel.roleKey" placeholder="" style="width:200px">
          <el-option v-for="item in roleTypeList" :key="item.key" :label="item.label" :value="item.key"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="说明">
        <el-input v-model="formModel.remark" placeholder="" />
      </el-form-item>
      <el-form-item label="是否管理员">
        <el-switch v-model="formModel.isAdmin" :active-value="1" :inactive-value="0" />
      </el-form-item>
      <el-form-item label="是否有效">
        <el-switch v-model="formModel.isValid" :active-value="1" :inactive-value="0" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submitRole">确
        定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogVisibleRoleUser" :title="dialogTitleRoleUser" width="1200px">
    <div style="width:100%">
      <el-row>
        <el-col :span="24">用户名称：<el-input placeholder="" v-model="userRoleSearch.userNameSearch" style="width:200px"
            clearable></el-input><el-button :icon="Search" type="info" style="margin-left: 20px;"
            @click="queryUserRoleData">搜索</el-button></el-col>
      </el-row>
      <div style="height:500px;margin-top:10px">
        <el-table class="eltableStyle" :data="tableDataUserRole" v-loading="loading" style="height:460px !important"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" min-width="8%" fixed="ture"></el-table-column>
          <template v-for="column in tableColumnsUserRole">
            <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
              :formatter="column.formatter" :fixed="column.fixed">
            </el-table-column>
          </template>
        </el-table>
        <div class="pageDiv">
          <el-pagination v-model:current-page="currentUserRole" v-model:page-size="sizeUserRole" background
            layout="total,sizes ,prev, pager, next,jumper" :total="totalUserRole" prev-text="上一页" next-text="下一页"
            @current-change="onCurrentChangeUserRole" :page-sizes="[10, 20, 30, 40, 50, 100, 200]"
            @size-change="handleSizeChangeUserRole" />
        </div>
      </div>
    </div>
    <template #footer>
      <el-button :icon="Plus" type="info" @click="addUserInfo()">添加</el-button>
      <el-button :icon="Delete" type="info" @click="deleteUserByRole()">删除</el-button>
      <el-button @click="dialogVisibleRoleUser = false" :icon="Close">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogVisibleUser" title="用户列表" width="1000px">
    <div style="width:100%">
      <el-row>
        <el-col :span="24"><label>用户名称：</label><el-input placeholder="" v-model="userSearch.userNameSearch"
            style="width:200px" clearable></el-input><label style="margin-left:10px;">账户名称：</label><el-input
            placeholder="" v-model="userSearch.loginNameSearch" style="width:200px" clearable></el-input><el-button
            :icon="Search" type="info" style="margin-left: 20px;" @click="queryUserData">搜索</el-button></el-col>
      </el-row>
      <div style="height:500px;margin-top:10px;width: 100%;">
        <el-table class="eltableStyle" :data="tableDataUser" v-loading="loading" style="height:460px !important"
          @selection-change="handleSelectionChangeUser">
          <el-table-column type="selection" min-width="8%" fixed="ture"></el-table-column>
          <template v-for="column in tableColumnsUser">
            <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
              :formatter="column.formatter" :fixed="column.fixed">
            </el-table-column>
          </template>
        </el-table>
        <div class="pageDiv">
          <el-pagination v-model:current-page="currentUser" v-model:page-size="sizeUser" background
            layout="total,sizes ,prev, pager, next,jumper" :total="totalUser" prev-text="上一页" next-text="下一页"
            @current-change="onCurrentChangeUser" :page-sizes="[10, 20, 30, 40, 50, 100, 200]"
            @size-change="handleSizeChangeUser" />
        </div>
      </div>
    </div>
    <template #footer>
      <el-button :icon="Check" type="info" @click="saveUserInfo()">保存</el-button>
      <el-button @click="dialogVisibleUser = false" :icon="Close">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogVisibleMenu" title="菜单配置" width="1000px">
    <div style="width:100%">
      <el-row>
        <el-col :span="24"><label>菜单名称：</label><el-input placeholder="" v-model="menuSearch.menuName"
            style="width:200px" clearable></el-input><el-button :icon="Search" type="info" style="margin-left: 20px;"
            @click="queryMenuData">搜索</el-button></el-col>
      </el-row>
      <div style="height:500px;margin-top:10px;width: 100%;overflow-y: auto;">
        <el-tree :data="menuTreeData" show-checkbox node-key="id" :default-expanded-keys="checkedKeys"
          :default-checked-keys="checkedKeys" :props="defaultProps" highlight-current check-strictly="true"
          ref="treeRef"></el-tree>
      </div>
    </div>
    <template #footer>
      <el-button :icon="Check" type="info" @click="saveMenuInfo()">保存</el-button>
      <el-button @click="dialogVisibleMenu = false" :icon="Close">关闭</el-button>
    </template>
  </el-dialog>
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
