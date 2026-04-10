<script setup lang="ts">
import { ref, onMounted, reactive, child } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { request } from '@/utils/request-login';
import { usePermission } from '@/hooks/usePermission';
import { reqGetOrgFromId, reqDeleteOrg, reqAddOrg, reqEditOrg, reqGetListByType, reqGetOrgListForDicType, reqGetOrgListPage, reqGetDivision } from '@/store/api/system-api';
import { Search, Plus, Edit, Avatar } from '@element-plus/icons-vue'
import dataUtilHelper from '@/utils/dataUtilHelper';
import { useTokenStore } from "@/store/myToken";
const store = useTokenStore()
const { hasPerm } = usePermission();

const treeData = ref([]);
const loading = ref(false);

const divisionList = ref([]);//区县
const orgTypeList = ref([]);//组织行业类别
onMounted(async () => {
  //获取区县信息
  let res = await reqGetDivision('');
  if (res.data && res.data.code === 200) {
    divisionList.value = res.data.data || [];
  }

  //获取组织行业类别
  res = await reqGetListByType('?category=组织行业类别');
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

const onCurrentChange = (thispage) => {
  current.value = thispage;
  queryData();
}

//列表查询
const queryData = async () => {
  loading.value = true;
  try {
    let paramsUrl = "?current=" + current.value + "&size=" + size.value;
    let node = selectedNode.value;
    if (node != null && node.parentId != '000') {
      if (node.parentId === '00') {
        paramsUrl += "&organizetypeid=" + node.organizetypeid;//选中二级菜单
      } else {
        if (node.children && node.children.length > 0) {
          paramsUrl += "&parentorgid=" + node.id;//选中有子项的菜单
        } else {
          paramsUrl += "&orgid=" + node.id;//选中子项
        }
      }
    }

    if (orgFullName.value != '') {
      paramsUrl += "&name=" + orgFullName.value
    }

    const res = await reqGetOrgListPage(paramsUrl);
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
    label: '选择',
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
    label: '组织名称',
    prop: 'fullname',
    width: '15%',
    fixed: true,
  },
  {
    label: '办公地点',
    prop: 'officeaddress',
    width: '15%'
  },
  {
    label: '经营性质',
    prop: 'property',
    width: '15%'
  },
  {
    label: '创建时间',
    prop: 'createdate',
    width: '15%',
    formatter: function (row, column, cellValue, index) {
      if (column.label = this.label) {
        return dataUtilHelper.GetDateToDate(cellValue);
      }
    }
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

const orgFullName = ref("")
const current = ref(1);//页签
const size = ref(10);//每页数量
const total = ref(0);//总数

const dialogVisibleOrg = ref(false);
const dialogTitleOrg = ref('');
const formModelOrg = ref({
  divisionid: '',//所属区县
  fullname: "",//组织名称
  manager: "",//联系人
  officeaddress: "",//办公地点
  phoneno: "",//联系电话
  code: "",//科室代码
  isvalid: "1",//是否有效
  organizetype: '',//组织类型
  organizetypeid: '',//组织类型id
  description: '',//备注
  orgid: '',//主键
  parentorgid: ''//父主键id
})
const resetFormModelOrg = ref(JSON.parse(JSON.stringify(formModelOrg.value)))//重置表单数据
const ruleOrgFormRef = ref(null);
const rulesOrg = ref({
  divisionid: [
    { required: true, message: '请选择所属区县', trigger: 'blur' }
  ],
  fullname: [
    { required: true, message: '组织名称不能为空', trigger: 'blur' }
  ],
  organizetypeid: [
    { required: true, message: '请选择组织类型', trigger: 'blur' }
  ],
})
const radioOrgId = ref("");//单选框
const saveType = ref("");//保存还是编辑
//添加或修改组织
const showOrgInfo = async (type) => {
  saveType.value = type;
  if (radioOrgId.value === '' && type === 'edit') {
    ElMessage.warning("请先选择组织进行修改")
    return
  }

  formModelOrg.value = JSON.parse(JSON.stringify(resetFormModelOrg.value));
  if (ruleOrgFormRef.value) {
    ruleOrgFormRef.value.resetFields();//重置验证
  }

  if (type == 'add') {
    let node = selectedNode.value;
    if (node === null || node.parentId == '000') {
      ElMessage.warning('请现在左侧树选择组织')
      return;
    } else {
      formModelOrg.value.parentorgid = node.parentId === '00' ? null : node.id;
    }
  }

  if (type == 'add') {
    dialogTitleOrg.value = '添加组织';
  } else {
    dialogTitleOrg.value = '修改组织';
    loadOrgData();
  }

  dialogVisibleOrg.value = true;
}

//初始化组织数据
const loadOrgData = async () => {
  try {
    const res = await reqGetOrgFromId(radioOrgId.value);
    let data = res.data.data;
    formModelOrg.value = {
      divisionid: data.divisionid,//所属区县
      fullname: data.fullname,//组织名称
      manager: data.manager,//联系人
      officeaddress: data.officeaddress,//办公地点
      phoneno: data.phoneno,//联系电话
      code: data.code,//科室代码
      isvalid: String(data.isvalid),//是否有效
      organizetype: data.organizetype,//组织类型
      organizetypeid: String(data.organizetypeid),//组织类型id
      description: data.description,//备注
      orgid: data.orgid,
      parentorgid: data.parentorgid
    };
  } catch {
    ElMessage.success('加载失败');
  }
}

const orgTypeSelectRef = ref();
//新增或修改组织
const submitOrg = async () => {
  if (!ruleOrgFormRef.value) {
    return;
  }
  ruleOrgFormRef.value.validate(async (valid) => {  // 注意：此时使用的是 ruleFormRef.value，而仅写 ruleFormRef 是拿不到值且会报错的;
    if (valid) {   // 注意：只有当所有的规则都满足后，此时的 valid 的值才为 true，才能执行下面的值;
      try {
        if (saveType.value == 'add') {
          formModelOrg.value.organizetype = orgTypeSelectRef.value.selectedLabel;
          await reqAddOrg(formModelOrg.value);
        } else {
          await reqEditOrg(radioOrgId.value, formModelOrg.value);
        }
        ElMessage.success('操作成功');
        dialogVisibleOrg.value = false;
        loadTree();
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
      <template #header>
        <span>组织管理</span>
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
                  <el-col :span="24">组织名称：<el-input placeholder="" v-model="orgFullName" style="width:200px"
                      clearable></el-input><el-button :icon="Search" type="info" style="margin-left: 20px;"
                      @click="queryData">搜索</el-button></el-col>
                </el-row>
                <el-row style="margin-top: 10px;">
                  <el-col :span="24">
                    <el-button :icon="Plus" type="info" style="margin-left: 20px;"
                      @click="showOrgInfo('add')">添加</el-button><el-button :icon="Edit" type="info"
                      style="margin-left: 20px;" @click="showOrgInfo('edit')">修改</el-button><el-button :icon="Avatar"
                      type="info" style="margin-left: 20px;" @click="">分配用户</el-button>
                  </el-col>
                </el-row>
              </div>
              <div style="flex-grow: 1;height:0;padding-top: 10px;">
                <el-table class="" :data="tableData" v-loading="loading" style="height:100%">
                  <template v-for="column in tableColumns">
                    <el-table-column :prop="column.prop" :label="column.label" :min-width="column.width"
                      :formatter="column.formatter" :fixed="column.fixed">
                      <template #default="scope">
                        <div v-if="column.label == '选择'">
                          <el-radio v-model="radioOrgId" :label="scope.row.orgid">{{ }}</el-radio>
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
          </el-splitter-panel>
        </el-splitter>
      </div>
    </el-card>
  </div>

  <el-dialog v-model="dialogVisibleOrg" :title="dialogTitleOrg" width="560px">
    <el-form :model="formModelOrg" label-width="100px" :rules="rulesOrg" ref="ruleOrgFormRef">
      <el-form-item label="所属区县" prop="divisionid">
        <el-select v-model="formModelOrg.divisionid" placeholder="">
          <el-option v-for="item in divisionList" :label="item.fullname" :value="item.id">
            {{ item.fullname }}
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="组织名称" prop="fullname">
        <el-input v-model="formModelOrg.fullname" />
      </el-form-item>
      <el-form-item label="联系人">
        <el-input v-model="formModelOrg.manager" placeholder="" />
      </el-form-item>
      <el-form-item label="办公地点">
        <el-input v-model="formModelOrg.officeaddress" placeholder="" />
      </el-form-item>
      <el-form-item label="联系电话">
        <el-input v-model="formModelOrg.phoneno" placeholder="" />
      </el-form-item>
      <el-form-item label="科室代码">
        <el-input v-model="formModelOrg.code" placeholder="" />
      </el-form-item>
      <el-form-item label="是否有效" prop="">
        <el-select v-model="formModelOrg.isvalid" placeholder="">
          <el-option label="无效" value="0">无效</el-option>
          <el-option label="有效" value="1">有效</el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="组织类型" prop="organizetypeid">
        <el-select v-model="formModelOrg.organizetypeid" placeholder="" ref="orgTypeSelectRef">
          <el-option v-for="item in orgTypeList" :label="item.codevalue" :value="item.codekey">
            {{ item.codevalue }}
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="formModelOrg.description" placeholder="" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisibleOrg = false">取消</el-button>
      <el-button type="primary" @click="submitOrg">确定</el-button>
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
