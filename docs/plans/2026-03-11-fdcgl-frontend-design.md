# FDCGL 前端管理端设计（real-eatate-project）

> 目标：基于已有后端 `fdcgl` 多模块系统，在现有 Vue3 前端项目上实现一个与后端完全打通的后台管理子系统（权限管理系统），覆盖登录、鉴权、菜单、用户管理、组织管理等基础能力，为后续业务办理与统计分析页面打下基础。

---

## 1. 现状与后端能力梳理

### 1.1 前端现状（real-eatate-project）

- 技术栈：Vue 3 + Vite + Element Plus + Pinia + Vue Router。
- 路由结构：
  - `router/index.ts`：基础路由，前缀 `createWebHistory('/realestateview')`，包含：
    - `/login`：登录页 `views/login/login.vue`
    - `/menu`：门户选择页 `views/main/menu.vue`（选择「权限管理系统」「xxx 开发管理平台」）
    - `/ht`：后台路由（通过 `ht_index.ts`）
    - `/fdc`：业务路由（通过 `fdc_index.ts`）
  - `router/ht_index.ts`：后台系统路由：
    - `/ht/home`：后台首页 `views/ht/main/Home.vue`，内部通过标签页承载各业务页面。
    - `/ht/firstpage`：默认首页。
    - `/ht/user`：用户管理 `views/ht/system/user.vue`。
    - `/ht/organization`：组织管理 `views/ht/system/organization.vue`。
    - `/ht/role`：角色管理 `views/ht/system/role.vue`。
    - `/ht/menu`：菜单管理 `views/ht/system/menu.vue`。
    - `/ht/oper-log`：操作日志 `views/ht/system/operLog.vue`。
    - `/ht/dict-type`：字典类型 `views/ht/system/dictType.vue`。
    - `/ht/dict-data`：字典数据 `views/ht/system/dictData.vue`。
- 状态管理：
  - `store/myToken.ts`：Pinia store，字段：
    - `token`：当前用户 token（持久化到 localStorage）。
    - `tabIndex`：当前激活的标签页 url。
    - `menuList`：左侧菜单树（menuid/menuname/url/child），**优先从后端 GET /menu/list 加载**，为空或失败时使用**默认系统管理菜单**。
  - `currentUser`：当前登录用户（来自 `GET /auth/me`），含 `userId`、`username`、`nickName`、`deptId`、`roles`、`permissions`，用于业务办理页默认申请人/用户ID；登录成功后拉取并持久化，登出时清空。
  - actions：`setHtMenuList(list)`、`setCurrentUser(user)`、`clearCurrentUser()`。
- 请求封装（当前已实现）：
  - `utils/request.ts`：
    - 请求头：非登录接口且存在 token 时设置 `satoken` 与 `Authorization: Bearer <token>`。
    - 响应：优先按 `R<T>` 处理，`code===401` 时提示并跳登录，`code!==200` 时提示 `msg`；保留 `is-success` 头兼容。
  - `store/api/login-api.ts`：`reqLogin(data)`、`reqLogout()`，使用 `moduleRequest('auth/')`。
- 登录页面 `views/login/login.vue`：
  - 使用表单 `username`/`password` 调用 `reqLogin`，按 `res.data.code===200 && res.data.data?.token` 判定成功，存 token 并跳转 `/menu`。

### 1.2 后端能力（fdcgl）

- 网关（system-gateway）：
  - 端口：`8080`。
  - 路由配置（`application.yml`）：
    - `/auth/**` → `lb://system-auth`
    - `/user/**,/role/**,/menu/**,/dept/**,/oper-log/**,/dict-type/**,/dict-data/**,/api/**` → `lb://system-admin`
    - `/biz/**` → `lb://system-business`
  - 鉴权：
    - 使用 Sa-Token，通过请求头 `satoken` 或 `Authorization: Bearer <token>` 校验。
    - 白名单：`/auth/login`、`/auth/logout`。
    - 未登录或 token 失效时返回 401，响应体为统一结构 `R.fail(401, "未登录或 Token 已失效")`。

- 统一响应结构（`R<T>`）：
  - 字段：`code`（int）、`msg`（String）、`data`（T）。
  - 约定：
    - 成功：`code = 200`，数据在 `data`。
    - 失败：`code != 200`，错误信息在 `msg`。

- 认证服务（system-auth）：
  - 控制器：`AuthController`，路径前缀 `/auth`。
  - `POST /auth/login`：
    - RequestBody：`{ username, password }`（目前后台通过 `verifyPassword(username, password)` 明文比对）。
    - 返回：`R<Map<String, String>>`，其中 `data.token` 为 Sa-Token token 值，`data.tokenType = "Bearer"`。
  - `GET /auth/me`（需已登录，**不入网关白名单**）：
    - 根据当前 token 从 Session 读取 `LoginUser`，返回 `R<LoginUser>`（userId、username、nickName、deptId、roles、permissions 等），供前端存储为「当前用户」并用于业务页默认申请人/用户ID。
  - `POST /auth/logout`：
    - 使用 `StpUtil.logout()` 注销当前登录。
    - 返回：`R.ok("注销成功", null)`。

- 系统管理（system-admin）：
  - 用户管理：
    - 控制器：`UserController`，前缀 `/user`。
    - `GET /user/page`：分页查询，参数：`current`、`size`、`username(可选)`、`status(可选)`。
    - `GET /user/{id}`：按 ID 查询。
    - `POST /user`：新增用户，RequestBody 为 `SysUser`。
    - `PUT /user`：修改用户。
    - `DELETE /user/{id}`：删除用户。
    - 实体 `SysUser` 字段：`userId`、`username`、`password`（hash）、`deptId`、`status`、`idCard`、`phone`、`createTime`、`integritySignature`。
  - 部门管理：
    - 控制器：`DeptController`，前缀 `/dept`。
    - `GET /dept/list`：返回所有部门列表。
    - `GET /dept/{id}`：按 ID 查询。
    - `POST /dept`：新增。
    - `PUT /dept`：修改。
    - `DELETE /dept/{id}`：删除。
    - 实体 `SysDept` 字段：`deptId`、`parentId`、`ancestors`、`deptName`、`orderNum`、`leader`、`status`、`integritySignature`。
  - 菜单管理：
    - 控制器：`MenuController`，前缀 `/menu`。
    - `GET /menu/list`：返回所有菜单/权限列表。
    - `GET /menu/{id}`：按 ID 查询。
    - `POST /menu`、`PUT /menu`、`DELETE /menu/{id}`：增删改。
    - 实体 `SysMenu` 字段：`menuId`、`menuName`、`parentId`、`orderNum`、`path`、`component`、`menuType(M/C/F)`、`visible(1/0)`、`perms`、`icon`、`status`、`integritySignature`。
  - 角色管理：
    - 控制器：`RoleController`，前缀 `/role`。
    - `GET /role/page`：分页，参数 `current`、`size`、`roleName`、`roleKey`。
    - `GET /role/list`：全部列表；`GET /role/{id}`；`POST /role`、`PUT /role`、`DELETE /role/{id}`。
    - 实体 `SysRole`：`roleId`、`roleName`、`roleKey`、`dataScope`、`status`、`createTime`。
  - 操作日志：
    - 控制器：`OperLogController`，前缀 `/oper-log`。
    - `GET /oper-log/list`：分页，参数 `current`、`size`、`title`、`businessType`、`status`（只读，无增删改）。
  - 字典类型：
    - 控制器：`DictTypeController`，前缀 `/dict-type`。
    - `GET /dict-type/page`、`/list`、`/{id}`；`POST`、`PUT`、`DELETE /dict-type/{id}`。
    - 实体 `DictType`：`dictId`、`dictName`、`dictType`、`status`、`remark` 等。
  - 字典数据：
    - 控制器：`DictDataController`，前缀 `/dict-data`。
    - `GET /dict-data/page`（参数含 `dictType`、`dictLabel`、`status`）、`GET /dict-data/list?dictType=`、`/{id}`；`POST`、`PUT`、`DELETE /dict-data/{id}`。
    - 实体 `DictData`：`dictCode`、`dictSort`、`dictLabel`、`dictValue`、`dictType`、`isDefault`、`status`、`remark` 等。

---

## 2. 设计目标与边界

### 2.1 设计目标

在不大改现有布局与交互的前提下，实现：

1. **登录与鉴权统一化**
   - 登录调用后端 `/auth/login`，使用后端期望的请求体结构；
   - 成功后持久化 token，并通过请求头 `satoken` 或 `Authorization: Bearer <token>` 与网关对接；
   - 未登录或 token 失效统一在前端拦截，跳转登录页。

2. **动态菜单与权限菜单渲染**
   - 前端不再写死菜单结构；
   - 登录后从 `/menu/list` 拉取 `SysMenu` 列表，根据 `parentId` 组装成树；
   - 仅展示 `menuType` 为目录/菜单、`visible=1` 的条目；
   - 左侧菜单依然使用现有 `LeftMenu + RecursiveMenu` 组件，只更换数据源。

3. **用户管理页面**
   - 完成 `views/ht/system/user.vue` 的列表、分页、搜索、增删改 UI 与后端接口对接。

4. **组织管理页面**
   - 完成 `views/ht/system/organization.vue` 的部门树展示与增删改；与 `/dept` 相关接口对接。

5. **系统管理其余功能**
   - 角色管理（`/ht/role`）：分页列表、按角色名称/权限字符查询、增删改；对接 `/role`。
   - 菜单管理（`/ht/menu`）：树形展示、新增根/子菜单、编辑、删除；对接 `/menu`。
   - 操作日志（`/ht/oper-log`）：分页查询，按模块标题、业务类型、状态筛选；只读，对接 `/oper-log/list`。
   - 字典类型（`/ht/dict-type`）：分页与增删改；对接 `/dict-type`。
   - 字典数据（`/ht/dict-data`）：分页与增删改，字典类型下拉来自 `/dict-type/list`；对接 `/dict-data`。

6. **默认菜单**
   - 当后端 `GET /menu/list` 返回空或请求失败时，使用前端内置的「默认系统管理菜单」：系统管理（目录）下挂 用户管理、组织管理、角色管理、菜单管理、操作日志、字典类型、字典数据，path 与上述路由一致，保证无后端菜单数据时仍可访问所有系统管理页。

### 2.2 设计边界

- 不对后端密码加密方案做前端预处理（不再做 md5），完全交由后端控制。
- 用户与角色的关联、角色与菜单的分配、按钮级权限（perms）前端过滤暂不实现，后续可扩展。
- 暂不改造业务办理（`/biz/**`）相关前端页面。

---

## 3. 鉴权与请求封装设计

### 3.1 Token 传递策略

- 登录成功后，将后端返回的 `token` 存入 Pinia：`store.token`，并通过 `pinia-plugin-persistedstate` 持久化到 localStorage。
- 所有需要鉴权的请求：
  - 在 axios request 拦截器中读取 `store.token`；
  - 同时设置两个请求头之一（灵活对接网关与后续扩展）：
    - `satoken: <token>`（与网关 `AuthGlobalFilter` 完全匹配）；
    - 或 `Authorization: Bearer <token>`（备用或拓展使用）。
- 登录接口 `/auth/login` 本身不携带 token，通过 url 包含 `"login"` 来排除 header 写入。

### 3.2 响应结构处理

- 所有经过统一网关的管理接口（/auth、/user、/dept、/menu 等）返回统一结构 `R<T>`：
  - `code === 200`：视为成功，使用 `data` 字段。
  - `code === 401`：视为未登录或 token 失效：
    - 清除本地 token；
    - 统一弹出提示「用户未登录或连接超时,请重新登录！」；
    - 跳转到登录页。
  - 其他 `code`：弹出后端返回的 `msg`。
- 原有对自定义响应头 `is-success` 的判断保留兼容，但不再作为主判定条件。

### 3.3 与现有 `moduleRequest` 的协同

- 保持 `moduleRequest` 兼容旧接口（如登录），不对其签名做破坏性调整。
- 新增的系统管理接口（/user、/dept、/menu）直接使用 `request` 实例：
  - 示例：
    - `request.get('/ht/user/page', { params: { current, size, username, status } })`
    - `request.post('/ht/user', formModel)`
    - `request.put('/ht/user', formModel)`
    - `request.delete('/ht/user/' + id)`
- 原有 `moduleRequest` 主要用于类似 `auth/`、历史 `.action` 接口，后续如需统一可再做二次封装。

---

## 4. 登录流程设计

### 4.1 页面交互

- 登录页面 `views/login/login.vue`：
  - 表单字段：
    - `username`：必填；
    - `password`：必填；
  - 交互：
    - 支持回车触发登录；
    - 点击「登录」按钮触发表单校验，通过后发送请求；
    - 登录成功：
      - 存储 token 至 `store.token`；
      - 跳转至 `/menu` 门户页。

### 4.2 接口调用

- 使用 `reqLogin` 调用 `POST /auth/login`：
  - 请求体：`{ username: ruleForm.username, password: ruleForm.password }`；
  - 不再写死固定账号/密码哈希，也不在前端做 md5。
- 响应处理：
  - 若 `res.data.code === 200 && res.data.data?.token`：
    - 视为成功，存储 token。
  - 否则：
    - 使用 `ElMessage.error(res.data.msg || '登录失败')` 提示。

### 4.3 失败与异常处理

- 网络错误或异常：
  - 在 catch 中提示「登录失败，请稍后重试」；
  - 停止 loading。
- 未登录或 token 失效：
  - 在全局响应拦截器中统一处理（见 3.2）。

---

## 5. 动态菜单与左侧导航

### 5.1 后端菜单结构与前端映射

- 后端 `SysMenu` 主要与前端相关字段：
  - `menuId`：菜单 ID。
  - `menuName`：名称。
  - `parentId`：父级 ID。
  - `orderNum`：显示顺序。
  - `path`：路由地址（前端）。
  - `menuType`：`M=目录`、`C=菜单`、`F=按钮`。
  - `visible`：`1=显示`、`0=隐藏`。

- 前端 `LeftMenu / RecursiveMenu` 目前使用的数据结构：
  - `menuid`：节点 id；
  - `menuname`：显示名称；
  - `url`：点击后对应的路由地址；
  - `child`：子节点数组。

### 5.2 数据转换逻辑

1. 调用 `GET /ht/menu/list` 获取平铺菜单列表（数组）。
2. 过滤：
   - 仅保留 `menuType` 为目录/菜单，即 `menuType === 'M' || menuType === 'C'`；
   - 仅保留 `visible === 1` 的条目；
   - 可根据后续权限在后端过滤，前端暂不再按 `perms` 过滤。
3. 将平铺列表按 `parentId` 组装成树：
   - parentId 为 0 或 null 的作为根节点。
   - 子节点挂载到对应父节点的 `child` 上，按 `orderNum` 排序。
4. 映射为前端结构：
   - `menuid = String(menu.menuId)`；
   - `menuname = menu.menuName`；
   - `url = menu.path`（需保证后端 `path` 与前端实际路由匹配，如 `/ht/user`、`/ht/organization`）；
   - `child` 为子菜单数组。

### 5.3 存储与使用

- 新增/调整 `store/myToken.ts`：
  - `menuList` 初始值为空数组 `[]`；
  - 新增 action：`setHtMenuList(list)` 或直接赋值（保持简单）。
- 加载时机：
  - 在后台首页 `views/ht/main/Home.vue` 的 `onMounted` 中：
    - 若 `store.htMenuList` 为空，则调用 `GET /ht/menu/list`；
    - 若返回数据非空，则转树后 `store.setHtMenuList(tree)`；
    - 若返回空或请求失败，则 `store.setHtMenuList(默认系统管理菜单)`，保证左侧始终有入口。
- 默认系统管理菜单（前端常量）：
  - 结构：单根「系统管理」（目录），子节点：用户管理 `/ht/user`、组织管理 `/ht/organization`、角色管理 `/ht/role`、菜单管理 `/ht/menu`、操作日志 `/ht/oper-log`、字典类型 `/ht/dict-type`、字典数据 `/ht/dict-data`。
  - 与 `tabsList` 中 path 一致，点击后通过 `openOrSwitchTab` 打开对应标签页。
- 左侧菜单 `views/ht/main/LeftMenu.vue`：
  - 从 `store.htMenuList` 读取菜单树；
  - 点击后通过 `store.htTabIndex = index.url` 驱动标签页切换。

---

## 6. 用户管理页面设计（views/ht/system/user.vue）

### 6.1 页面布局

- 主要区域：
  - **查询区域**（顶部）：
    - 输入框：用户名；
    - 下拉框：状态（全部/启用/禁用）；
    - 按钮：查询、重置、新增。
  - **列表区域**：
    - 表格（`el-table`）列：
      - 用户 ID（userId）
      - 账号（username）
      - 所属组织/部门（deptId，后续可接部门名称）
      - 状态（status，1=启用、0=禁用，使用标签展示）
      - 创建时间（createTime）
      - 操作列：编辑、删除。
  - **分页区域**：
    - 使用 `el-pagination` 绑定 current/size/total。
  - **对话框区域**：
    - 新增/编辑共用一个 `el-dialog`：
      - 字段：账号、所属组织（先简单用数字 ID 输入/下拉）、状态；
      - 新增时显示密码输入（暂时可选）；编辑时可不展示密码字段。

### 6.2 与后端接口对接

- 列表：
  - `GET /user/page?current=&size=&username=&status=`
  - 使用 axios：
    - `request.get('/ht/user/page', { params: { current, size, username, status } })`
  - 响应：
    - 若 `code === 200`，则 `data` 为 `IPage<SysUser>`，包含：
      - `records`：数组；
      - `total`：总数；
      - `current`、`size` 等。
- 新增：
  - `POST /user`，body 为 `SysUser`：
    - 初期只传必要字段：`username`、`deptId`、`status`、`password`（可选）；
  - 成功后刷新列表。
- 修改：
  - `PUT /user`，body 为完整或部分 `SysUser`（至少包含 `userId`）；
  - 成功后刷新列表。
- 删除：
  - `DELETE /user/{id}`，成功后刷新列表。

### 6.3 交互细节

- 所有增删改请求成功后统一弹出 `ElMessage.success('操作成功')`；
- 出错时弹出后端 `msg`。

---

## 7. 组织管理页面设计（views/ht/system/organization.vue）

### 7.1 页面布局

- 左侧：部门树（`el-tree` 或 `el-tree + el-card`）。
- 右侧：选中部门的详情和编辑表单，或使用弹窗。
- 操作：
  - 新增根部门；
  - 在某个节点下新增子部门；
  - 编辑部门；
  - 删除部门（需二次确认）。

### 7.2 与后端接口对接

- 加载列表：
  - `GET /dept/list`；
  - 使用 `request.get('/ht/dept/list')`。
  - 转换为树结构（与菜单类似）：
    - `deptId` → id；
    - `parentId`；
    - `deptName` → label；
    - `orderNum`、`leader`、`status` 保留在节点数据中。
- 新增：
  - `POST /dept`，body 为 `SysDept`（至少包含 `parentId`、`deptName`、`orderNum`、`status`）。
- 修改：
  - `PUT /dept`，body 为 `SysDept`（包含 `deptId`）。
- 删除：
  - `DELETE /dept/{id}`。

---

## 8. 退出登录与全局行为

- 门户页 `views/main/menu.vue` 中的退出：
  - 调用 `POST /auth/logout`；
  - 无论是否成功，清空 `store.token`，跳转 `/login` 并刷新页面。
- 全局拦截器在捕获 401 后：
  - 统一清除 token 和跳转登录，避免各页重复处理。

---

## 9. 角色 / 菜单 / 操作日志 / 字典页面与接口对照

| 功能     | 路由/Path     | 页面文件                    | 主要接口 |
|----------|---------------|-----------------------------|----------|
| 用户管理 | `/ht/user`     | `views/ht/system/user.vue`   | GET/POST/PUT/DELETE `/user`、`/user/page` |
| 组织管理 | `/ht/organization` | `views/ht/system/organization.vue` | GET `/dept/list`，POST/PUT/DELETE `/dept` |
| 角色管理 | `/ht/role`     | `views/ht/system/role.vue`   | GET `/role/page`，POST/PUT/DELETE `/role` |
| 菜单管理 | `/ht/menu`     | `views/ht/system/menu.vue`   | GET `/menu/list`，POST/PUT/DELETE `/menu` |
| 操作日志 | `/ht/oper-log` | `views/ht/system/operLog.vue` | GET `/oper-log/list`（只读） |
| 字典类型 | `/ht/dict-type` | `views/ht/system/dictType.vue` | GET `/dict-type/page`、`/list`，POST/PUT/DELETE `/dict-type` |
| 字典数据 | `/ht/dict-data` | `views/ht/system/dictData.vue` | GET `/dict-data/page`、`/list?dictType=`，POST/PUT/DELETE `/dict-data` |

后台首页 `Home.vue` 的 `tabsList` 包含上述 path 与组件的映射，用于标签页与左侧菜单联动。

---

## 10. 业务办理（/biz）前端

### 10.1 入口与路由

- 门户页「xxx开发管理平台」进入 `/fdc/home`，重定向至 `/fdc/home/apply`。
- 布局：`views/fdc/main/Home.vue`，顶部导航「企业申请」「我的申请」「任务中心」，主区 `RouterView`。
- 子路由（`router/fdc_index.ts`）：
  - `/fdc/home/apply`：企业申请 `views/fdc/biz/apply.vue`
  - `/fdc/home/my-list`：我的申请列表 `views/fdc/biz/myList.vue`
  - `/fdc/home/task-center`：任务中心 `views/fdc/biz/taskCenter.vue`
  - `/fdc/home/detail/:id`：业务详情 `views/fdc/biz/detail.vue`

### 10.2 当前用户与业务页默认值

- 登录成功后调用 `GET /auth/me`，将返回的 `LoginUser` 存为 `store.currentUser`（并持久化）；登出时 `clearCurrentUser()`。
- 有 token 但无 `currentUser` 时（如首次部署或清除过 storage），在路由 `beforeEach` 中静默拉取一次 `/auth/me` 并写入 store。
- 业务办理页默认使用 `store.currentUser.userId`（及 `roles` 拼接为 roleKeys）：企业申请页默认申请人ID，我的申请列表默认用户ID与角色，详情页从 query 或 currentUser 预填 userId/roleKeys。

### 10.3 企业申请页

- **获取初始数据**：`GET /biz/apply/init?userId=`，返回 `ApplyInitVO`（firstTime、availableProcessKeys、previousMainId、company、main 等）。
- **提交**：`POST /biz/apply/submit`，body 为 `ApplySubmitDTO`（applyUserId、processKey、copyAttachmentsFromMainId、company、main）。
- 表单含：申请人ID（默认当前登录用户，可改）、流程类型、企业信息、业务信息。

### 10.4 我的申请列表

- **列表**：`GET /biz/main/list?userId=&roleKeys=`，按数据范围返回 `List<BizMainVO>`。
- 表格列：业务ID、主项编码/名称、当前节点、状态、流程实例ID，操作「详情」。

### 10.5 业务详情页

- **详情**：`GET /biz/main/{id}?userId=&roleKeys=`（可见性校验）。
- **附件列表**：`GET /biz/main/{id}/attachments`；预览/下载通过 axios 带 token 请求 blob，再创建 Object URL 打开或下载。
- **报表**：`GET /biz/main/{id}/reports`；`POST /biz/main/{id}/report/generate?format=pdf|word` 生成后刷新报表列表并支持下载。
- **打包下载**：请求 `GET /biz/main/{id}/package`（blob）后触发 zip 下载。

### 10.6 与请求封装

- 文件流接口使用 `responseType: 'blob'`；在 `request` 响应拦截器中遇到 `responseType === 'blob'` 时跳过 R 结构解析，直接返回 response。

### 10.7 任务中心（待办/在办、办结、派件）

- **入口**：开发管理平台顶部导航「任务中心」，路由 `/fdc/home/task-center`，页面 `views/fdc/biz/taskCenter.vue`。
- **我的待办**：
  - 接口：`GET /workflow/task/my?userId=`，返回任务列表（id、name、processInstanceId、taskDefinitionKey、assignee）。
  - 操作：办结（弹窗可选 outcome：不予受理/不予决定/通过）、派件（填写被派件人用户ID）、关联业务（跳我的申请）。
- **办结**：`POST /biz/task/complete`，body `{ taskId, variables }`（variables 可含 outcome）。
- **派件**：`POST /biz/task/assign`，body `{ taskId, assigneeUserId }`。
- **参与中的流程**：`GET /workflow/task/involved?userId=`，返回 processInstanceId、businessKey；支持「查看业务」跳转详情（businessKey 即业务主键 id）。
- **网关要求**：任务中心拉取待办与参与列表需调用 workflow 服务。若网关未配置 `/workflow/**`，需在 system-gateway 的 `application.yml` 中增加路由，例如：`Path=/workflow/**` → `lb://system-workflow`，否则「我的待办」「参与中的流程」将无法拉取数据；办结与派件走 `/biz/task/*`，无需额外配置。

---

## 11. 按钮级权限标识（前端约定）

前端使用 `usePermission().hasPerm(code)` 控制系统管理页按钮显示；权限来源为 `GET /auth/me` 返回的 `permissions`（后端由角色/菜单/用户授权合并得到）。未配置 perms 的菜单项不参与左侧菜单过滤；无对应权限时按钮不展示，接口仍由后端鉴权。

| 模块 | 权限标识 | 说明 |
|------|----------|------|
| 用户管理 | `system:user:add` / `system:user:edit` / `system:user:remove` | 新增 / 编辑 / 删除 |
| 组织(部门) | `system:dept:add` / `system:dept:edit` / `system:dept:remove` | 新增根/子部门、编辑、删除 |
| 角色管理 | `system:role:add` / `system:role:edit` / `system:role:remove` | 新增 / 编辑 / 删除 |
| 菜单管理 | `system:menu:add` / `system:menu:edit` / `system:menu:remove` | 新增根/子菜单、编辑、删除 |
| 字典类型/数据 | `system:dict:add` / `system:dict:edit` / `system:dict:remove` | 新增 / 编辑 / 删除（两页共用） |
| 操作日志 | 仅查询，无按钮权限 | - |

后端在 `sys_menu` 中为按钮配置 `perms` 为上述标识，并通过角色/用户授权后，登录用户 `permissions` 中会包含相应编码，前端即可按需显示按钮。

---

## 12. 后续扩展点（不在本次实现范围内）

- 用户与角色关联、角色与菜单分配（按钮级权限前端已按 perms 过滤，见第 11 节）。
- 安全配置（/api/security/**）管理页面。
- 任务中心（待办/在办、办结、派件）已实现，见 10.7；需网关配置 `/workflow/**` 才能拉取待办与参与列表。

---

## 13. 修订记录

| 日期       | 修订内容 |
|------------|----------|
| 2026-03-11 | 初版：登录/鉴权/动态菜单/用户/组织管理设计。 |
| 2026-03-11 | 补充系统管理全量：角色、菜单、操作日志、字典类型、字典数据；路由与页面文件清单；默认菜单策略（后端无数据时使用前端默认系统管理菜单）。 |
| 2026-03-11 | 现状描述更新为当前实现：请求头 satoken/Authorization、R 结构处理、登录/登出、menuList 来源与默认菜单、全部 ht 路由与页面列表。 |
| 2026-03-11 | 新增第 10 节「业务办理（/biz）前端」：fdc 路由与布局、企业申请（init/submit）、我的申请列表、业务详情（附件/报表/打包下载）、blob 响应在 request 中的处理；修订记录改为第 12 节。 |
| 2026-03-11 | 对接 `GET /auth/me`：登录成功后拉取并存储 currentUser，登出清空；store 增加 currentUser、setCurrentUser、clearCurrentUser 及持久化；业务页（企业申请/我的申请/详情）默认使用 currentUser.userId 与 roles；路由 beforeEach 在有 token 无 currentUser 时静默拉取 /auth/me。设计文档补充「当前用户与业务页默认值」及 /auth/me 说明。 |
| 2026-03-11 | 权限体验：新增 `src/hooks/usePermission.ts`（hasPerm/hasAnyPerm/hasRole/hasAnyRole）；Home 构建菜单树时按 `perms` 与 currentUser.permissions 过滤节点；用户/组织/角色/菜单/字典类型/字典数据页「新增/编辑/删除/确定」按钮按 system:user:add 等标识做 v-if 控制；设计文档新增第 11 节「按钮级权限标识」及与后端 sys_menu 的约定。 |
| 2026-03-11 | 任务中心：fdc 增加「任务中心」导航与路由 `/fdc/home/task-center`；页面实现我的待办（GET /workflow/task/my）、参与中的流程（GET /workflow/task/involved）、办结（POST /biz/task/complete）、派件（POST /biz/task/assign）；设计文档新增 10.7 节与网关 /workflow/** 配置说明。 |

