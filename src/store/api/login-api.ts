/***
 * 登录与当前用户
 */
import { moduleRequest } from "@/utils/request-login";

const authRequest = moduleRequest(`auth/`);

// 登录
export const reqLogin = (data) => {
    return authRequest("login", data, 'post');
}

/** 获取当前登录用户信息（需已登录，GET /auth/me） */
export const reqMe = () => {
    return authRequest("me", '', 'get');
}

// 退出登录
export const reqLogout = () => {
    return authRequest("logout", {}, 'post');
}

