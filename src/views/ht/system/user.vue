<script setup lang="ts">
import { ref, onMounted, reactive, child } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { request } from '@/utils/request-login';
import { usePermission } from '@/hooks/usePermission';
import { reqGetUserFromUserId, reqAddUser, reqEditUser, reqGetListByType, reqGetOrgListForDicType, reqGetUserFromOrgId, reqGetPageRoleListByUserIds, reqGetPageRoleListByUserId, reqAddUserRolesBatch, reqDelUserRolesBatch } from '@/store/api/system-api';
import { Search, Plus, Edit, Avatar } from '@element-plus/icons-vue'
import dataUtilHelper from '@/utils/dataUtilHelper';
import qs from 'qs';
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore()
const { hasPerm } = usePermission();

const treeData = ref([]);
const loading = ref(false);
const orgTypeList = ref([]);//组织行业类别
onMounted(async () => {
  //获取组织行业类别
  let res = await reqGetListByType('?category=组织行业类别');
  if (res.data && res.data.code === 200) {
    orgTypeList.value = res.data.data || [];
  }
  await loadTree();
  await queryData();
});

const loadTree = async () => {
  try {
    let listdata = [{
      id: '0',
      label: '组织类型',
      children: [],
      parentId: '000',
    }];
    for (let i = 0; i < orgTypeList.value.length; i++) {
      listdata[0]["children"].push({
        id: orgTypeList.value[i]["id"],
        label: orgTypeList.value[i]["codevalue"],
        children: [],
        organizetypeid: orgTypeList.value[i]["codekey"],
        parentId: '00',
      })
    }

    //获取组织树菜单
    const resOrg = await reqGetOrgListForDicType('');
    let orgTree = [];
    if (resOrg.data && resOrg.data.code === 200) {
      orgTree = resOrg.data.data || [];
    }

    orgTree = dataUtilHelper.replaceTreeField(orgTree, {
      orgid: 'id',
      parentorgid: 'parentId',
      fullname: 'label',
    })//替换为el-tree字段

    //将组织机构字典与组织机构进行合并
    for (let i = 0; i < listdata[0]["children"].length; i++) {
      for (let a = 0; a < orgTree.length; a++) {
        if (listdata[0]["children"][i]["organizetypeid"] == orgTree[a]["organizetypeid"]) {
          listdata[0]["children"][i]["children"].push(orgTree[a]);
        }
      }
    }

    treeData.value = listdata;
  } catch (e) {
    console.log(e)
  }
};
//换页
const onCurrentChange = (thispage) => {
  current.value = thispage;
  queryData();
}
//更换每页显示条数
const handleSizeChange = (val) => {
  size.value = val;
  queryData();
}

const searchUserCondition = ref({
  username: '',//用户名
  loginname: '',//登录名
  isvalid: '请选择'//是否有效
})//用户查询条件

//列表查询
const queryData = async () => {
  loading.value = true;
  try {
    let paramsUrl = "?current=" + current.value + "&size=" + size.value;
    if (searchUserCondition.value.isvalid != '请选择') {
      paramsUrl += "&isvalid=" + searchUserCondition.value.isvalid
    }
    if (searchUserCondition.value.username != '') {
      paramsUrl += "&username=" + searchUserCondition.value.username
    }
    if (searchUserCondition.value.loginname != '') {
      paramsUrl += "&loginname=" + searchUserCondition.value.loginname
    }
    let node = selectedNode.value;
    //只有点击真实的组织才查询相应组织下的人员
    if (node != null && node.parentId != '000' && node.parentId != '00') {
      paramsUrl += "&orgid=" + node.id;
    }

    const res = await reqGetUserFromOrgId(paramsUrl);
    if (res.data && res.data.code === 200) {
      const list = res.data.data.records || [];
      tableData.value = list;
      total.value = res.data.data.total;
    }
  } finally {
    loading.value = false;
  }
};

const tableData = ref([]);
const tableColumns = ref([
  {
    label: '序号',
    prop: 'per_id',
    width: '5%',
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
    width: '15%',
    fixed: true,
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
  {
    label: '是否有效',
    prop: 'isvalid',
    width: '15%',
    formatter: function (row, column, cellValue, index) {
      return dataUtilHelper.callBackIsValid(row.isvalid);
    }
  },
  {
    label: '操作',
    prop: '',
    width: '10%',
  },
])

// 2. 树组件配置项
const treeProps = reactive({
  label: 'label',
  children: 'children',
  id: 'id',
  organizetypeid: 'organizetypeid',
  parentId: 'parentId'
});

// 3. 选中状态管理
const selectedNodeId = ref<number | string>(''); // 绑定单选框的v-model
const selectedNode = ref<any>(null); // 存储选中的节点完整数据

// 4. 单选框变更事件：更新选中节点
const handleRadioChange = (data: any) => {
  selectedNode.value = data;
  console.log('选中节点：', data);
};

// 5. 节点点击事件（可选：点击父节点展开/折叠，点击子节点选中单选框）
const handleNodeClick = (data: any) => {
  // // 仅子节点点击时选中对应单选框
  // if (!data.children || data.children.length === 0) {
  selectedNodeId.value = data.id;
  selectedNode.value = data;
  // }

  queryData();
};

const current = ref(1);//页签
const size = ref(10);//每页数量
const total = ref(0);//总数

const dialogVisibleUser = ref(false);
const dialogTitleUser = ref('');
const formModelUser = ref({
  loginname: '',//账号名称
  password: "",//密码
  name: "",//真实姓名
  canlogin: 0,//是否允许登录
  isvalid: 1,//是否有效
  issingletonlogin: 0,//是否单例登录
  sourceid: "",//CA编码
  idno: '',//身份证号
  sex: '男',//性别
  birthday: '',//出生年月日
  orgid: '',//组织ID
})
const resetFormModelUser = ref(JSON.parse(JSON.stringify(formModelUser.value)))//重置表单数据
const ruleUserFormRef = ref(null);
const rulesUser = ref({
  loginname: [
    { required: true, message: '账户名称不能为空', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '真实姓名不能为空', trigger: 'blur' }
  ],
})

const selecttionUserList = ref([]);//选中的用户
const handleSelectionChange = (val) => {
  selecttionUserList.value = val;
}

const saveType = ref("");//保存还是编辑
//添加或修改组织
const showUserInfo = async (type) => {
  saveType.value = type;

  formModelUser.value = JSON.parse(JSON.stringify(resetFormModelUser.value));
  if (ruleUserFormRef.value) {
    ruleUserFormRef.value.resetFields();//重置验证
  }

  if (type == 'add') {
    dialogTitleUser.value = '添加用户';
    let node = selectedNode.value;
    if (node === null || node.parentId == '000' || node.parentId == '00') {
      ElMessage.warning('请在左侧树选择组织')
      return;
    } else {
      formModelUser.value.orgid = node.id;
    }
  } else {
    if (selecttionUserList.value.length == 0) {
      ElMessage.warning('请选择用户')
      return
    }

    if (selecttionUserList.value.length > 1) {
      ElMessage.warning('请选择单个用户')
      return
    }

    dialogTitleUser.value = '修改用户';
    loadUserData();
  }

  dialogVisibleUser.value = true;
}

//初始化用户数据
const loadUserData = async () => {
  try {
    const res = await reqGetUserFromUserId(selecttionUserList.value[0]['userId']);
    let data = res.data.data;

    formModelUser.value.loginname = data.loginname;//账号名称
    formModelUser.value.password = data.password;//密码
    formModelUser.value.name = data.name;//真实姓名
    formModelUser.value.canlogin = data.canlogin == '' ? 0 : data.canlogin;//是否允许登录
    formModelUser.value.isvalid = data.isvalid == '' ? 0 : data.isvalid;//是否有效
    formModelUser.value.issingletonlogin = data.issingletonlogin == '' ? 0 : data.issingletonlogin;//是否单例登录
    formModelUser.value.sourceid = data.sourceid;//CA编码
    formModelUser.value.idno = data.idno;//身份证号
    formModelUser.value.sex = data.sex;//性别
    formModelUser.value.birthday = data.birthday;//出生年月日
    formModelUser.value.orgid = data.orgid;//组织ID
  } catch {
    ElMessage.success('加载失败');
  }
}

//新增或修改用户
const submitUser = async () => {
  if (!ruleUserFormRef.value) {
    return;
  }
  ruleUserFormRef.value.validate(async (valid) => {  // 注意：此时使用的是 ruleFormRef.value，而仅写 ruleFormRef 是拿不到值且会报错的;
    if (valid) {   // 注意：只有当所有的规则都满足后，此时的 valid 的值才为 true，才能执行下面的值;
      try {
        let jsonData = {
          loginname: formModelUser.value.loginname,//账号名称
          password: formModelUser.value.password,//密码
          name: formModelUser.value.name,//真实姓名
          canlogin: formModelUser.value.canlogin,//是否允许登录
          isvalid: formModelUser.value.isvalid,//是否有效
          issingletonlogin: formModelUser.value.issingletonlogin,//是否单例登录
          sourceid: formModelUser.value.sourceid,//CA编码
          idno: formModelUser.value.idno,//身份证号
          sex: formModelUser.value.sex,//性别
          birthday: formModelUser.value.birthday,//出生年月日
          orgid: formModelUser.value.orgid,//组织ID
        }
        if (saveType.value == 'add') {
          jsonData["createuserid"] = store.currentUser.userId;
          await reqAddUser(jsonData);
        } else {
          jsonData["userId"] = selecttionUserList.value[0]["userId"];
          jsonData["lmuserid"] = store.currentUser.userId;
          await reqEditUser(selecttionUserList.value[0]["userId"], jsonData);
        }
        ElMessage.success('操作成功');
        dialogVisibleUser.value = false;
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

const dialogVisibleRole = ref(false);
//打开分配角色
const showAssignRoleInfo = () => {
  saveOrViewRoles.value = 'save';
  if (selecttionUserList.value.length == 0) {
    ElMessage.warning('请选择用户')
    return
  }
  dialogVisibleRole.value = true;
  queryRoleData();
}

const roleSearch = ref({
  rolename: '',
  isadmin: '请选择'
})
const currentRole = ref(1);
const sizeRole = ref(100);
const totalRole = ref(0);

const tableDataRole = ref([]);
const tableColumnsRole = ref([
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
    label: '角色名',
    prop: 'roleName',
    width: '15%'
  },
  {
    label: '角色类型',
    prop: 'roleKey',
    width: '15%'
  },
  {
    label: '是否管理员',
    prop: 'isAdmin',
    width: '15%',
    formatter: function (row, column, cellValue, index) {
      if (row.isAdmin == 1) {
        return '是';
      } else if (row.isAdmin == 0) {
        return '否';
      } else {
        return ''
      }
    }
  },
])
// 查询未分配角色列表
const queryRoleData = async () => {
  try {
    let paramsUrl = "?current=" + currentRole.value + "&size=" + sizeRole.value + "&rolename=" + roleSearch.value.rolename;
    if (roleSearch.value.isadmin != '请选择') {
      paramsUrl += "&isadmin=" + roleSearch.value.isadmin;
    }
    let userIds = [];
    for (let i = 0; i < selecttionUserList.value.length; i++) {
      userIds.push(selecttionUserList.value[i]["userId"])
    }

    if (saveOrViewRoles.value == 'save') {
      paramsUrl += '&userids=' + userIds.join(',').toString();
      const res = await reqGetPageRoleListByUserIds(paramsUrl);
      if (res.data && res.data.code === 200) {
        const list = res.data.data.records || [];
        tableDataRole.value = list;
        totalRole.value = res.data.data.total;
      }
    } else {
      paramsUrl += '&userid=' + userId.value;
      const res = await reqGetPageRoleListByUserId(paramsUrl);
      if (res.data && res.data.code === 200) {
        const list = res.data.data.records || [];
        tableDataRole.value = list;
        totalRole.value = res.data.data.total;
      }
    }

  } catch (e) {
    console.log(e);
  }
}
//角色分页
const onCurrentChangeRole = (thispage) => {
  currentRole.value = thispage;
  queryRoleData();
}
//角色分页每页数据大小
const handleSizeChangeRole = (val) => {
  sizeRole.value = val;
  queryRoleData();
}
const selecttionRoleList = ref([]);//选中的角色
const handleSelectionChangeRole = (val) => {
  selecttionRoleList.value = val;
}

//保存用户角色关系
const saveUsersRoles = async () => {
  if (selecttionRoleList.value.length == 0) {
    ElMessage.warning('请选择需要分配的角色');
    return;
  }
  try {
    let userIds = [];
    for (let i = 0; i < selecttionUserList.value.length; i++) {
      userIds.push(selecttionUserList.value[i]["userId"])
    }

    let roleIds = [];
    for (let i = 0; i < selecttionRoleList.value.length; i++) {
      roleIds.push(selecttionRoleList.value[i]["roleId"])
    }
    await reqAddUserRolesBatch(qs.stringify({
      userids: userIds.join(',').toString(),
      roleids: roleIds.join(',').toString(),
    }));
    ElMessage.success('操作成功');
    dialogVisibleRole.value = false;
    queryData();
  } catch (e) {
    console.error(e);
  }
}

const saveOrViewRoles = ref('');//判断是分配角色还是查看角色
const userId = ref('');
//查看角色
const showUserRoles = (row) => {
  saveOrViewRoles.value = 'view';
  userId.value = row.userId;
  dialogVisibleRole.value = true;
  queryRoleData();
}

//删除选中的用户已分配角色
const delRolesByUser = async () => {
  if (selecttionRoleList.value.length == 0) {
    ElMessage.warning('请选择角色');
    return;
  }
  try {
    let roleids = [];
    for (let i = 0; i < selecttionRoleList.value.length; i++) {
      roleids.push(selecttionRoleList.value[i]["roleId"]);
    }
    await reqDelUserRolesBatch(qs.stringify({ userid: userId.value, roleids: roleids.join(',').toString() }));
    ElMessage.success('操作成功');
    queryRoleData();
  } catch (e) {
    console.error(e);
  }
}

</script>

<template>
  <div class="page-wrapper">
    <el-card class="toolbar-card">
      <template #header>
        <span>用户管理</span>
      </template>
      <div style="height:100%;width:100%;">
        <el-splitter>
          <el-splitter-panel size="20" style="height:100%">
            <!-- 多层级树菜单 -->
            <el-tree :data="treeData" :props="treeProps" node-key="id" :default-expand-all="false"
              @node-click="handleNodeClick" :expand-on-click-node="false" default-expanded-keys="0" highlight-current>
              <!-- 自定义节点内容：父节点仅展示文本，子节点加单选框 -->
              <template #default="{ node, data }">
                <div class="tree-node-content">
                  <!-- 仅子节点（无children）显示单选框 -->
                  <el-radio v-if="!data.children || data.children.length === 0" v-model="selectedNodeId"
                    :label="data.id" @change="handleRadioChange(data)" style="margin-right:8px" />
                  <!-- 节点文本 -->
                  <span>{{ node.label }}</span>
                </div>
              </template>
            </el-tree>
          </el-splitter-panel>
          <el-splitter-panel height="100%" size="80">
            <div style="height:calc(100% - 40px);padding: 20px;display: flex;flex-direction: column;">
              <div>
                <el-row>
                  <el-col :span="24">姓名：<el-input placeholder="" v-model="searchUserCondition.username"
                      style="width:200px" clearable></el-input><label style="margin-left: 10px;">账号：</label><el-input
                      placeholder="" v-model="searchUserCondition.loginname" style="width:200px"
                      clearable></el-input><label style="margin-left: 10px;">是否有效：</label>
                    <el-select v-model="searchUserCondition.isvalid" placeholder="" style="width:200px">
                      <el-option value="请选择" label="请选择">请选择</el-option>
                      <el-option value="1" label="有效">有效</el-option>
                      <el-option value="0" label="无效">无效</el-option>
                    </el-select>
                    <el-button :icon="Search" type="info" style="margin-left: 20px;"
                      @click="queryData">搜索</el-button></el-col>
                </el-row>
                <el-row style="margin-top: 10px;">
                  <el-col :span="24">
                    <el-button :icon="Plus" type="info" style="margin-left: 20px;"
                      @click="showUserInfo('add')">添加</el-button><el-button :icon="Edit" type="info"
                      style="margin-left: 20px;" @click="showUserInfo('edit')">修改</el-button><el-button :icon="Avatar"
                      type="info" style="margin-left: 20px;" @click="showAssignRoleInfo">分配角色</el-button>
                  </el-col>
                </el-row>
              </div>
              <div style="flex-grow: 1;height:0;padding-top: 10px;">
                <el-table class="" :data="tableData" v-loading="loading" style="height:100%"
                  @selection-change="handleSelectionChange">
                  <el-table-column type="selection" min-width="6%" fixed="ture"></el-table-column>
                  <template v-for="column in tableColumns">
                    <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
                      :formatter="column.formatter" :fixed="column.fixed">
                      <template #default="scope">
                        <div v-if="column.label == '操作'">
                          <a style="color:#3e89c0;display:block;cursor: pointer;"
                            @click="showUserRoles(scope.row)">查看角色</a>
                        </div>
                      </template>
                    </el-table-column>
                  </template>
                </el-table>
              </div>
              <div class="pageDiv">
                <el-pagination v-model:current-page="current" v-model:page-size="size" background
                  layout="total,sizes ,prev, pager, next,jumper" :total="total" prev-text="上一页" next-text="下一页"
                  @current-change="onCurrentChange" @size-change="handleSizeChange"
                  :page-sizes="[10, 20, 30, 40, 50, 100, 200]" />
              </div>
            </div>
          </el-splitter-panel>
        </el-splitter>
      </div>
    </el-card>
  </div>

  <el-dialog v-model="dialogVisibleUser" :title="dialogTitleUser" width="560px">
    <el-form :model="formModelUser" label-width="130px" :rules="rulesUser" ref="ruleUserFormRef">
      <el-form-item label="账号名称" prop="loginname">
        <el-input v-model="formModelUser.loginname" clearable />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="formModelUser.password" placeholder="" show-password clearable />
      </el-form-item>
      <el-form-item label="真实姓名" prop="name">
        <el-input v-model="formModelUser.name" placeholder="" clearable />
      </el-form-item>
      <el-form-item label="是否允许登录">
        <el-switch v-model="formModelUser.canlogin" :active-value="1" :inactive-value="0" active-text="是"
          inactive-text="否" />
      </el-form-item>
      <el-form-item label="是否有效" prop="">
        <el-switch v-model="formModelUser.isvalid" :active-value="1" :inactive-value="0" active-text="是"
          inactive-text="否" />
      </el-form-item>
      <el-form-item label="是否单例登录" prop="">
        <el-switch v-model="formModelUser.issingletonlogin" :active-value="1" :inactive-value="0" active-text="是"
          inactive-text="否" />
      </el-form-item>
      <el-form-item label="CA编码">
        <el-input v-model="formModelUser.sourceid" placeholder="" clearable />
      </el-form-item>
      <el-form-item label="身份证号">
        <el-input v-model="formModelUser.idno" placeholder="" clearable />
      </el-form-item>
      <el-form-item label="性别" prop="">
        <!-- <el-switch v-model="formModelUser.sex" active-value="男" inactive-value="女" active-text="男" inactive-text="女" /> -->
        <el-select v-model="formModelUser.sex">
          <el-option key="男">男</el-option>
          <el-option key="女">女</el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="出生年月日" prop="">
        <el-date-picker v-model="formModelUser.birthday" placeholder="" type="date" format="YYYY-MM-DD"
          value-format="YYYY-MM-DD" clearable></el-date-picker>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisibleUser = false">取消</el-button>
      <el-button type="primary" @click="submitUser">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogVisibleRole" :title="saveOrViewRoles == 'save' ? '分配角色' : '已分配角色列表'" width="960px">
    <div style="width:100%">
      <el-row>
        <el-col :span="24"><label>角色名称：</label><el-input placeholder="" v-model="roleSearch.rolename"
            style="width:200px" clearable></el-input><label style="margin-left:10px;">是否管理员：</label><el-select
            v-model="roleSearch.isadmin" placeholder="" style="width:200px">
            <el-option value="请选择" label="请选择"></el-option>
            <el-option value="1" label="是"></el-option>
            <el-option value="0" label="否"></el-option>
          </el-select><el-button :icon="Search" type="info" style="margin-left: 20px;"
            @click="queryRoleData">搜索</el-button></el-col>
      </el-row>
      <div style="height:500px;margin-top:10px;width: 100%;">
        <el-table class="eltableStyle" :data="tableDataRole" v-loading="loading" style="height:460px !important"
          @selection-change="handleSelectionChangeRole">
          <el-table-column type="selection" min-width="8%" fixed="ture"></el-table-column>
          <template v-for="column in tableColumnsRole">
            <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
              :formatter="column.formatter" :fixed="column.fixed">
            </el-table-column>
          </template>
        </el-table>
        <div class="pageDiv">
          <el-pagination v-model:current-page="currentRole" v-model:page-size="sizeRole" background
            layout="total,sizes ,prev, pager, next,jumper" :total="totalRole" prev-text="上一页" next-text="下一页"
            @current-change="onCurrentChangeRole" :page-sizes="[10, 20, 30, 40, 50, 100, 200]"
            @size-change="handleSizeChangeRole" />
        </div>
      </div>
    </div>
    <template #footer>
      <el-button @click="dialogVisibleRole = false">取消</el-button>
      <el-button v-if="saveOrViewRoles == 'save'" type="info" @click="saveUsersRoles">保存</el-button>
      <el-button v-if="saveOrViewRoles == 'view'" type="info" @click="delRolesByUser">删除</el-button>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss">
.page-wrapper {
  display: flex;
  flex-direction: column;
  // gap: 12px;
  height: 100%;
}

.toolbar-card {
  flex: 0 0 auto;
  height: 100%;

  :deep(.el-card__body) {
    padding: 0;
  }
}

//隐藏radio前面的label
:deep(.el-radio__label) {
  display: none !important;
}
</style>
