/***
 * 登录与当前用户
 */
import { moduleRequest } from "@/utils/request-system";
import { request } from "@/utils/request-login";

const menuRequest = moduleRequest(`menu`); //菜单

const orgRequest = moduleRequest(`org`); //组织

const dictDataRequest = moduleRequest(`dict-data`); //字典

const roleRequest = moduleRequest('role');//角色

const userRequest = moduleRequest('user');//用户

// 根据ID获取菜单
export const reqGetMenuFromId = (data) => {
    return menuRequest("/", data, 'get');
}

// 删除菜单
export const reqDeleteMenu = (id) => {
    return menuRequest("/" + id, "", 'post');
}

// 新增菜单
export const reqAddMenu = (data) => {
    return menuRequest("/add", data, 'post');
}

// 获取菜单列表
export const reqGetMenuList = (menuType) => {
    return menuRequest("/list/" + menuType, "", 'get');
}

// 分页列表
export const reqGetMenuListPage = (data) => {
    return menuRequest("/page", data, 'get');
}

// 修改菜单
export const reqEditMenu = (id, data) => {
    return menuRequest("/update/" + id, data, 'post');
}

// 根据父节点id获取菜单列表(参数 {parent_id}?isClude=)isClude(是否包含父节点 0 否 1 是)
export const reqGetMenuListForParentId = (params) => {
    return menuRequest("/menuTreelist/" + params, "", 'get');
}

// 根据ID获取组织
export const reqGetOrgFromId = (data) => {
    return orgRequest("/", data, 'get');
}

// 删除组织
export const reqDeleteOrg = (id) => {
    return orgRequest("/" + id, "", 'post');
}

// 新增组织
export const reqAddOrg = (data) => {
    return orgRequest("/add", data, 'post');
}

// 获取组织列表
export const reqGetOrgList = (data) => {
    return orgRequest("/list", data, 'get');
}

// 按字典类型查询组织列表
export const reqGetOrgListForDicType = (data) => {
    return orgRequest("/orglist", data, 'get');
}

// 获取组织分页列表 
export const reqGetOrgListPage = (data) => {
    return orgRequest("/page", data, 'get');
}

// 修改组织
export const reqEditOrg = (id, data) => {
    return orgRequest("/update/" + id, data, 'post');
}

// 按字典类型查询列表 字段category
export const reqGetListByType = (data) => {
    return dictDataRequest("/listByType", data, 'get');
}

// 查询区县字典
export const reqGetDivision = (data) => {
    return dictDataRequest("/queryDivision", data, 'get');
}

// 获取角色分页列表 
export const reqGetRoleListPage = (data) => {
    return roleRequest("/page", data, 'get');
}

// 新增角色
export const reqAddRole = (data) => {
    return roleRequest("/add", data, 'post');
}

// 修改角色
export const reqEditRole = (id, data) => {
    return roleRequest("/update/" + id, data, 'post');
}

// 根据ID获取角色
export const reqGetRoleFromId = (data) => {
    return roleRequest("/", data, 'get');
}

// 删除角色
export const reqDeleteRole = (id) => {
    return roleRequest("/" + id, "", 'post');
}

// 根据角色id查询用户列表
export const reqGetUserFromRoleId = (data) => {
    return roleRequest("/queryUserListById", data, 'get');
}

// 查询未授权用户分页列表
export const reqGetUserPageById = (data) => {
    return roleRequest("/queryUserPageById", data, 'get');
}

// 新增用户和角色关系
export const reqAddUserRole = (data) => {
    return roleRequest("/addUserRoles", data, 'post');
}

// 删除用户和角色关系
export const reqDelUserRole = (data) => {
    return roleRequest("/delUserRoles", data, 'post');
}

// 角色菜单关系编辑
export const reqEditRoleMenus = (data) => {
    return roleRequest("/editRoleMenus", data, 'post');
}

// 根据角色ID查询角色菜单
export const reqGetMenuListByRoleId = (data) => {
    return roleRequest("/queryMenusListByRoleId", data, 'get');
}

// 根据组织id查询用户分页列表
export const reqGetUserFromOrgId = (data) => {
    return userRequest("/queryPageListByOrgId", data, 'get');
}

// 新增用户
export const reqAddUser = (data) => {
    return userRequest("/add", data, 'post');
}

// 修改用户
export const reqEditUser = (id, data) => {
    return userRequest("/update/" + id, data, 'post');
}

// 根据id查询用户
export const reqGetUserFromUserId = (data) => {
    return userRequest("/", data, 'get');
}

// 根据用户ID查询已分配角色分页列表
export const reqGetPageRoleListByUserId = (data) => {
    return userRequest("/queryPageListByUserId", data, 'get');
}

// 根据用户IDs查询未分配角色分页列表
export const reqGetPageRoleListByUserIds = (data) => {
    return userRequest("/queryRolesListByUserIds", data, 'get');
}

// 用户角色关系新增
export const reqAddUserRolesBatch = (data) => {
    return userRequest("/addUserRolesBatch", data, 'post');
}

// 用户角色关系删除
export const reqDelUserRolesBatch = (data) => {
    return userRequest("/delUserRolesBatch", data, 'post');
}