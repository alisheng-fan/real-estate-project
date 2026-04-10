# FDCGL 前端管理端实现计划（real-eatate-project）

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 按照 `2026-03-11-fdcgl-frontend-design.md` 设计，在现有 Vue3 前端项目中打通 FDCGL 后端的登录、鉴权、菜单、用户管理、组织管理能力，形成一个可用的后台管理闭环。

**Architecture:** 复用现有路由与布局（`/login` → `/menu` → `/ht/home` 标签页），通过 axios 拦截器与 Vite 代理（`/ht` 前缀）访问网关统一入口，按后端 `R<T>` 结构解析响应，将菜单/用户/部门数据挂到 Vue 组件与 Pinia store 上。

**Tech Stack:** Vue 3、Vite、TypeScript、Pinia、Vue Router、Element Plus、Axios。

---

## Task 1: 统一请求与鉴权头部（satoken / R 结构）

**Files:**
- Modify: `src/utils/request.ts`

**Step 1: 调整请求头为 satoken / Authorization**

```ts
// 在 request.interceptors.request.use 中：
// 1. 移除对 'x-access-token' 的写入；
// 2. 在非登录接口且存在 token 时，写入：
//    config.headers['satoken'] = mainStore.token;
//    config.headers['Authorization'] = `Bearer ${mainStore.token}`;
```

**Step 2: 响应拦截中按 R<T> 结构处理 401**

```ts
// 在 request.interceptors.response.use 的 response 分支中：
// 1. 如果 response.data && typeof response.data.code === 'number'：
//    - 若 code === 401：
//        - 提示「用户未登录或连接超时,请重新登录！」；
//        - mainStore.token = ''；
//        - 调用 backToLogin();
//        - return Promise.reject(response);
//    - 若 code !== 200：
//        - 使用 ElMessage.error(response.data.msg || '请求失败');
//        - return Promise.reject(response);
//    - 若 code === 200：返回 response。
```

**Step 3: 保留 is-success 头的兼容逻辑**

```ts
// 在现有 is-success 检查逻辑前后，插入上述 code 判断，保证新逻辑优先生效，旧逻辑用于兼容老接口。
```

**Step 4: 运行与验证**

Run:

```bash
cd /Users/wuyuwei/Documents/work/vsCodePros/real-eatate-project
npm run build
```

Expected:
- TypeScript 构建通过，无语法错误。

---

## Task 2: 登录对接 /auth/login 并移除写死账号

**Files:**
- Modify: `src/store/api/login-api.ts`
- Modify: `src/views/login/login.vue`

**Step 1: 确认登录 API 使用 data 中的 username/password**

```ts
// src/store/api/login-api.ts
// 确保：
// export const reqLogin = (data) => request("login", data, 'post');
// 不再在 API 层写死任何用户名或密码。
```

**Step 2: 修改登录页面使用表单数据而非写死账号**

```ts
// src/views/login/login.vue - login 方法：
// 1. 使用 ruleFormRef.value.validate 校验用户名/密码必填；
// 2. 调用：
//    reqLogin({ username: ruleForm.value.username, password: ruleForm.value.password })
// 3. 将原来硬编码的用户名 'denglinhai' 和固定哈希密码删除；
```

**Step 3: 按 R<T> 结构判断登录成功与错误**

```ts
// 在 then(res => ...) 内：
// - if (res.data && res.data.code === 200 && res.data.data?.token)：
//     store.token = res.data.data.token
//     router.push("/menu")
//   else：
//     ElMessage.error(res.data?.msg || "登录失败")
```

**Step 4: 运行与手动验证**

Run:

```bash
npm run dev
```

Expected manual test:
- 输入后端已有用户与密码组合；
- 登录成功后跳转 `/menu`，network 面板可见请求 `/ht/auth/login` 返回 `code=200`；Pinia 中出现非空 token。

---

## Task 3: Pinia store 中的菜单改为动态加载

**Files:**
- Modify: `src/store/myToken.ts`

**Step 1: 将 menuList 初始值改为空数组**

```ts
// state 中：
menuList: [] as any[],
```

**Step 2: 增加一个简易 action 设置菜单列表（可选）**

```ts
actions: {
  setHtMenuList(list: any[]) {
    this.menuList = list;
  }
},
// persist 中保持只持久化 token（不持久化 menuList），避免旧数据影响：
persist: {
  storage: localStorage,
  pick: ['token']
}
```

**Step 3: 构建通过验证**

Run:

```bash
npm run build
```

Expected:
- 编译通过，使用时组件可以正常访问 `store.htMenuList`（即使为空数组）。

---

## Task 4: 动态加载菜单并驱动 LeftMenu

**Files:**
- Modify: `src/views/ht/main/Home.vue`
- Modify: `src/views/ht/main/LeftMenu.vue`（仅如需小幅调整）

**Step 1: 在 Home.vue 中按需加载菜单**

```ts
// src/views/ht/main/Home.vue
// 在 onMounted 中：
// 1. 若 store.htMenuList.length === 0：
//    - 调用 request.get('/ht/menu/list')
//    - 按设计文档将平铺 SysMenu 列表转换为树（过滤 menuType、visible），映射为 { menuid, menuname, url, child }
//    - 调用 store.setHtMenuList(treeData)
```

**Step 2: 确认 LeftMenu 读取的是 store.htMenuList**

```ts
// src/views/ht/main/LeftMenu.vue
// 保持：
const menuList = store.htMenuList;
// 如需响应式，确保使用 computed 或直接使用 store.htMenuList（Pinia state 已是响应式）。
```

**Step 3: 手动验证菜单**

Run:

```bash
npm run dev
```

Expected manual test:
- 登录成功，进入 `/menu` 后点击「权限管理系统」跳转 `ht/home`；
- 左侧菜单根据后端 `sys_menu` 实际数据展示（而非设计时写死结构）；点击菜单可驱动顶部标签与内容切换。

---

## Task 5: 用户管理页面 - 列表与分页

**Files:**
- Modify: `src/views/ht/system/user.vue`

**Step 1: 引入依赖与基础状态**

```ts
// script setup 中：
// 1. 引入：
//    import { ref, onMounted } from 'vue';
//    import { ElMessage, ElMessageBox } from 'element-plus';
//    import { request } from '@/utils/request';
// 2. 定义：
//    const loading = ref(false);
//    const list = ref<any[]>([]);
//    const total = ref(0);
//    const queryForm = ref({ username: '', status: null });
//    const page = ref({ current: 1, size: 10 });
```

**Step 2: 实现获取列表函数**

```ts
// 函数 fetchList：
const fetchList = async () => {
  loading.value = true;
  try {
    const res = await request.get('/ht/user/page', {
      params: {
        current: page.value.current,
        size: page.value.size,
        username: queryForm.value.username || undefined,
        status: queryForm.value.status ?? undefined,
      },
    });
    if (res.data?.code === 200) {
      const data = res.data.data;
      list.value = data.records || [];
      total.value = data.total || 0;
    }
  } finally {
    loading.value = false;
  }
};
// onMounted 时调用 fetchList();
```

**Step 3: 列表与分页模板**

```vue
<!-- template 中增加： -->
<el-form :inline="true" :model="queryForm">
  <el-form-item label="用户名">
    <el-input v-model="queryForm.username" placeholder="请输入用户名" />
  </el-form-item>
  <el-form-item label="状态">
    <el-select v-model="queryForm.status" placeholder="全部">
      <el-option label="全部" :value="null" />
      <el-option label="启用" :value="1" />
      <el-option label="禁用" :value="0" />
    </el-select>
  </el-form-item>
  <el-form-item>
    <el-button type="primary" @click="page.current = 1; fetchList()">查询</el-button>
    <el-button @click="/* 重置并刷新 */">重置</el-button>
    <el-button type="success" @click="handleAdd">新增</el-button>
  </el-form-item>
</el-form>

<el-table :data="list" v-loading="loading">
  <!-- 各列定义：userId, username, deptId, status, createTime, 操作 -->
</el-table>

<el-pagination
  v-model:current-page="page.current"
  v-model:page-size="page.size"
  :total="total"
  @current-change="fetchList"
  @size-change="(size) => { page.size = size; page.current = 1; fetchList(); }"
/>
```

**Step 4: 运行与验证**

Run:

```bash
npm run dev
```

Expected manual test:
- 能看到用户表格，接口请求 `/ht/user/page` 成功，分页/搜索生效。

---

## Task 6: 用户管理页面 - 新增、编辑、删除

**Files:**
- Modify: `src/views/ht/system/user.vue`

**Step 1: 定义表单与弹窗状态**

```ts
const dialogVisible = ref(false);
const dialogTitle = ref('新增用户');
const formModel = ref<any>({
  userId: null,
  username: '',
  deptId: null,
  status: 1,
  password: '',
});
const isEdit = ref(false);
```

**Step 2: 新增/编辑/删除方法**

```ts
const handleAdd = () => {
  isEdit.value = false;
  dialogTitle.value = '新增用户';
  formModel.value = { userId: null, username: '', deptId: null, status: 1, password: '' };
  dialogVisible.value = true;
};

const handleEdit = (row: any) => {
  isEdit.value = true;
  dialogTitle.value = '编辑用户';
  formModel.value = { ...row, password: '' };
  dialogVisible.value = true;
};

const submitForm = async () => {
  try {
    if (isEdit.value) {
      await request.put('/ht/user', formModel.value);
    } else {
      await request.post('/ht/user', formModel.value);
    }
    ElMessage.success('操作成功');
    dialogVisible.value = false;
    fetchList();
  } catch (e) {
    // 错误已在拦截器处理，可按需提示
  }
};

const handleDelete = async (row: any) => {
  await ElMessageBox.confirm('是否确认删除该用户？', '提示', { type: 'warning' });
  await request.delete(`/ht/user/${row.userId}`);
  ElMessage.success('删除成功');
  fetchList();
};
```

**Step 3: 对话框模板**

```vue
<el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
  <el-form :model="formModel" label-width="80px">
    <el-form-item label="账号">
      <el-input v-model="formModel.username" />
    </el-form-item>
    <el-form-item label="部门ID">
      <el-input v-model="formModel.deptId" />
    </el-form-item>
    <el-form-item label="状态">
      <el-switch v-model="formModel.status" :active-value="1" :inactive-value="0" />
    </el-form-item>
    <el-form-item v-if="!isEdit" label="密码">
      <el-input v-model="formModel.password" show-password />
    </el-form-item>
  </el-form>
  <template #footer>
    <el-button @click="dialogVisible = false">取消</el-button>
    <el-button type="primary" @click="submitForm">确定</el-button>
  </template>
</el-dialog>
```

**Step 4: 验证 CRUD**

Run:

```bash
npm run dev
```

Expected manual test:
- 能新增、编辑、删除用户，列表实时刷新。

---

## Task 7: 组织管理页面 - 部门树展示

**Files:**
- Modify: `src/views/ht/system/organization.vue`

**Step 1: 引入依赖与加载数据**

```ts
// script setup 中：
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { request } from '@/utils/request';

const treeData = ref<any[]>([]);
const loading = ref(false);

const fetchDeptList = async () => {
  loading.value = true;
  try {
    const res = await request.get('/ht/dept/list');
    if (res.data?.code === 200) {
      const list = res.data.data || [];
      treeData.value = buildDeptTree(list);
    }
  } finally {
    loading.value = false;
  }
};

onMounted(fetchDeptList);
```

**Step 2: 实现平铺转树**

```ts
const buildDeptTree = (items: any[]) => {
  const map = new Map<number, any>();
  const roots: any[] = [];
  items.forEach((item) => {
    const node = {
      id: item.deptId,
      parentId: item.parentId,
      label: item.deptName,
      raw: item,
      children: [] as any[],
    };
    map.set(item.deptId, node);
  });
  map.forEach((node) => {
    if (!node.parentId || node.parentId === 0) {
      roots.push(node);
    } else {
      const parent = map.get(node.parentId);
      parent ? parent.children.push(node) : roots.push(node);
    }
  });
  return roots;
};
```

**Step 3: 模板展示**

```vue
<el-card>
  <template #header>组织管理</template>
  <el-skeleton v-if="loading" :rows="4" animated />
  <el-tree
    v-else
    :data="treeData"
    node-key="id"
    default-expand-all
    :props="{ label: 'label', children: 'children' }"
  />
</el-card>
```

**Step 4: 验证**

Run:

```bash
npm run dev
```

Expected manual test:
- 能看到部门树结构，节点与后端 `sys_dept` 数据一致。

---

## Task 8: 组织管理页面 - 新增、编辑、删除

**Files:**
- Modify: `src/views/ht/system/organization.vue`

**Step 1: 新增/编辑弹窗状态**

```ts
const dialogVisible = ref(false);
const dialogTitle = ref('新增部门');
const formModel = ref<any>({
  deptId: null,
  parentId: 0,
  deptName: '',
  orderNum: 1,
  leader: '',
  status: 1,
});
const isEdit = ref(false);
const currentParentId = ref<number | null>(null);
```

**Step 2: 新增、编辑、删除方法**

```ts
const openAddRoot = () => {
  isEdit.value = false;
  dialogTitle.value = '新增根部门';
  formModel.value = { deptId: null, parentId: 0, deptName: '', orderNum: 1, leader: '', status: 1 };
  dialogVisible.value = true;
};

const openAddChild = (node: any) => {
  isEdit.value = false;
  dialogTitle.value = '新增子部门';
  formModel.value = { deptId: null, parentId: node.id, deptName: '', orderNum: 1, leader: '', status: 1 };
  dialogVisible.value = true;
};

const openEdit = (node: any) => {
  isEdit.value = true;
  dialogTitle.value = '编辑部门';
  const raw = node.raw;
  formModel.value = {
    deptId: raw.deptId,
    parentId: raw.parentId,
    deptName: raw.deptName,
    orderNum: raw.orderNum,
    leader: raw.leader,
    status: raw.status,
  };
  dialogVisible.value = true;
};

const submitDept = async () => {
  if (isEdit.value) {
    await request.put('/ht/dept', formModel.value);
  } else {
    await request.post('/ht/dept', formModel.value);
  }
  ElMessage.success('操作成功');
  dialogVisible.value = false;
  fetchDeptList();
};

const removeDept = async (node: any) => {
  await ElMessageBox.confirm('是否确认删除该部门？', '提示', { type: 'warning' });
  await request.delete(`/ht/dept/${node.id}`);
  ElMessage.success('删除成功');
  fetchDeptList();
};
```

**Step 3: 在树节点上增加操作按钮**

```vue
<el-tree
  :data="treeData"
  node-key="id"
  default-expand-all
  :props="{ label: 'label', children: 'children' }"
>
  <template #default="{ node, data }">
    <span class="custom-tree-node">
      <span>{{ node.label }}</span>
      <span>
        <el-button text size="small" @click.stop="openAddChild(data)">新增子</el-button>
        <el-button text size="small" @click.stop="openEdit(data)">编辑</el-button>
        <el-button text size="small" type="danger" @click.stop="removeDept(data)">删除</el-button>
      </span>
    </span>
  </template>
</el-tree>
```

**Step 4: 验证 CRUD**

Run:

```bash
npm run dev
```

Expected manual test:
- 能在组织页面新增根部门/子部门、编辑与删除，树结构即时刷新。

---

## Task 9: 退出登录调用 /auth/logout

**Files:**
- Modify: `src/views/main/menu.vue`
- Optionally Modify: `src/store/api/login-api.ts`（增加 logout API）

**Step 1: 新增 logout API**

```ts
// src/store/api/login-api.ts
export const reqLogout = () => {
  return request("logout", {}, 'post');
};
```

**Step 2: 在 menu.vue 的退出逻辑中调用后端**

```ts
// src/views/main/menu.vue
import { reqLogout } from '@/store/api/login-api';

async function loginOut() {
  // 先弹确认框
  if (confirmType === 'confirm') {
    try {
      await reqLogout();
    } catch (e) {
      // 忽略错误，后续统一清理本地状态
    }
    store.token = '';
    router.push('/login');
    window.location.reload();
  }
}
```

**Step 3: 验证**

Run:

```bash
npm run dev
```

Expected manual test:
- 从门户页点击「退出」，
  - network 面板出现 `/ht/auth/logout` 请求；
  - 前端 token 被清空，并回到登录页。

---

## Task 10: 基础自测与代码检查

**Files:**
- (No direct file changes, run tools only)

**Step 1: 运行构建与基础检查**

Run:

```bash
cd /Users/wuyuwei/Documents/work/vsCodePros/real-eatate-project
npm run build
```

Expected:
- Build 成功无错误。

**Step 2: 运行本地开发并做端到端自测**

Run:

```bash
npm run dev
```

手动验证流程：
- 使用后端已有账号密码登录；
- 进入 `/menu`，可切换到「权限管理系统」；
- 进入 `/ht/home`，左侧菜单为后端实时数据（或默认系统管理菜单）；
- 用户管理、组织管理、角色管理、菜单管理、操作日志、字典类型、字典数据：列表/树与增删改正常；
- 点击退出：调用 `/auth/logout`，返回登录页。

---

## Task 11: 系统管理扩展（角色 / 菜单 / 操作日志 / 字典类型 / 字典数据）

**Goal:** 补齐系统管理下角色、菜单、操作日志、字典类型、字典数据五个模块的前端页面与路由，与后端 API 一一对接。

**Files:**
- Create: `src/views/ht/system/role.vue`
- Create: `src/views/ht/system/menu.vue`
- Create: `src/views/ht/system/operLog.vue`
- Create: `src/views/ht/system/dictType.vue`
- Create: `src/views/ht/system/dictData.vue`
- Modify: `src/router/ht_index.ts`（新增 5 条路由）
- Modify: `src/views/ht/main/Home.vue`（tabsList 新增 5 项并 import 组件）

**接口与页面要点：**
- 角色：`GET /ht/role/page`，POST/PUT/DELETE `/ht/role`，字段 roleName、roleKey、dataScope、status。
- 菜单：`GET /ht/menu/list` 转树，POST/PUT/DELETE `/ht/menu`，树节点操作（新增根/子、编辑、删除）。
- 操作日志：`GET /ht/oper-log/list` 分页，参数 title、businessType、status；只读无增删改。
- 字典类型：`GET /ht/dict-type/page`、POST/PUT/DELETE，字段 dictName、dictType、status、remark。
- 字典数据：`GET /ht/dict-type/list` 供下拉；`GET /ht/dict-data/page`、POST/PUT/DELETE，字段 dictType、dictLabel、dictValue、dictSort、isDefault、status。

**验证：** 进入各 path 能正常列表/树与增删改（操作日志仅查询）。

---

## Task 12: 默认系统管理菜单（后端无数据时使用）

**Goal:** 当 `GET /ht/menu/list` 返回空或请求失败时，设置 store.htMenuList 为前端内置的默认系统管理菜单，保证左侧始终有「系统管理」及下属 7 个子菜单（用户/组织/角色/菜单/操作日志/字典类型/字典数据），path 与 tabsList 一致。

**Files:**
- Modify: `src/views/ht/main/Home.vue`

**Step 1: 定义默认菜单常量**

在 `Home.vue` 中定义常量（与 LeftMenu/RecursiveMenu 所需结构一致：menuid、menuname、url、child）：

```ts
const DEFAULT_SYSTEM_MENU = [
  {
    menuid: 'system',
    menuname: '系统管理',
    child: [
      { menuid: 'sys-user', menuname: '用户管理', url: '/ht/user' },
      { menuid: 'sys-org', menuname: '组织管理', url: '/ht/organization' },
      { menuid: 'sys-role', menuname: '角色管理', url: '/ht/role' },
      { menuid: 'sys-menu', menuname: '菜单管理', url: '/ht/menu' },
      { menuid: 'sys-log', menuname: '操作日志', url: '/ht/oper-log' },
      { menuid: 'sys-dict-type', menuname: '字典类型', url: '/ht/dict-type' },
      { menuid: 'sys-dict-data', menuname: '字典数据', url: '/ht/dict-data' },
    ],
  },
];
```

**Step 2: 菜单加载逻辑**

在 onMounted 中调用 `GET /ht/menu/list` 后：
- 若 `res.data?.code === 200` 且 `list = res.data.data` 非空数组：按现有逻辑 buildMenuTree(list)，再 `store.setHtMenuList(tree)`。
- 否则（空数组或请求失败）：`store.setHtMenuList(DEFAULT_SYSTEM_MENU)`。

**Step 3: 验证**

- 后端无菜单数据或接口不可用时，进入 `/ht/home` 仍能看到「系统管理」及 7 个子项，点击可打开对应标签页。

---

## Task 13: 业务办理（/biz）前端

**Goal:** 实现「开发管理平台」业务办理入口：企业申请（init + 表单 + submit）、我的申请列表、业务详情（附件列表、报表生成与下载、打包下载）。

**Files:**
- Modify: `src/router/fdc_index.ts`（home 下增加 apply、my-list、detail 子路由，home 默认重定向到 apply）
- Modify: `src/views/fdc/main/Home.vue`（布局：顶部导航 + RouterView）
- Create: `src/views/fdc/biz/apply.vue`
- Create: `src/views/fdc/biz/myList.vue`
- Create: `src/views/fdc/biz/detail.vue`
- Modify: `src/utils/request.ts`（响应拦截器中 `responseType === 'blob'` 时直接 return response，不解析 R）

**接口与要点：**
- `GET /ht/biz/apply/init?userId=`；`POST /ht/biz/apply/submit`（body: applyUserId, processKey, copyAttachmentsFromMainId, company, main）。
- `GET /ht/biz/main/list?userId=&roleKeys=`；`GET /ht/biz/main/{id}?userId=&roleKeys=`。
- 附件：`GET .../attachments`、`.../attachment/{id}/view`、`.../attachment/{id}/download`（blob）；报表：`GET .../reports`、`POST .../report/generate?format=pdf|word`；打包：`GET .../package`（blob）。预览/下载均通过 axios 带 token 请求 blob 后创建 Object URL。

**验证：** 从门户进入「xxx开发管理平台」，可进入企业申请、填写申请人ID并获取初始数据、提交；我的申请列表可查；详情页可看附件、生成报表、下载。

---

## Task 14: 当前用户（/auth/me）与业务页默认值

**Goal:** 对接后端 `GET /auth/me`，登录后存储当前用户信息；业务办理页默认使用当前用户 ID（及角色），无需手填。

**Files:**
- Modify: `src/store/api/login-api.ts`（新增 `reqMe()`，使用 `request.get('/ht/auth/me')`）
- Modify: `src/store/myToken.ts`（state 增加 `currentUser`，actions 增加 `setCurrentUser`、`clearCurrentUser`，persist 增加 `currentUser`）
- Modify: `src/views/login/login.vue`（登录成功后调用 `reqMe` 并 `store.setCurrentUser(...)`）
- Modify: `src/views/main/menu.vue`（退出时 `store.clearCurrentUser()`）
- Modify: `src/router/index.ts`（beforeEach 中：有 token 无 currentUser 时静默拉取 `/auth/me` 并写入 store；修正 exception 判断逻辑避免重复 next）
- Modify: `src/views/fdc/biz/apply.vue`（申请人ID默认 `store.currentUser?.userId`，展示「已使用当前登录用户」提示）
- Modify: `src/views/fdc/biz/myList.vue`（用户ID/角色默认来自 currentUser，详情跳转时 query 带 userId/roleKeys）
- Modify: `src/views/fdc/biz/detail.vue`（无 query 时从 store.currentUser 预填 userId、roleKeys）

**验证：** 登录后进入企业申请/我的申请，申请人ID或用户ID已为当前用户，可正常获取初始数据、提交、列表与详情。

---

## 修订记录

| 日期       | 修订内容 |
|------------|----------|
| 2026-03-11 | 初版：Task 1–10，登录/鉴权/菜单/用户/组织/登出及自测。 |
| 2026-03-11 | 新增 Task 11（系统管理扩展：角色/菜单/操作日志/字典类型/字典数据）、Task 12（默认系统管理菜单）；更新 Task 10 验证步骤。 |
| 2026-03-11 | 新增 Task 13（业务办理前端）：fdc 路由与布局、企业申请页、我的申请列表、业务详情页；request 响应拦截器对 blob 的跳过处理。 |
| 2026-03-11 | 新增 Task 14（当前用户 /auth/me）：reqMe、store.currentUser、登录/登出/路由拉取、业务页默认 userId/roleKeys。 |

