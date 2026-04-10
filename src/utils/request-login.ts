import axios from 'axios'
import { useTokenStore } from '@/store/myToken'
import { ElMessage } from 'element-plus';
import router from '@/router/index';
import { ref } from 'vue';

export const request = axios.create({
    baseURL: '',
    timeout: 360000
})

const mainStore = useTokenStore();

const excludeUrl = ref([
    "login",
])//不需要登录验证的接口

// HTTP request 拦截器
request.interceptors.request.use(
    (config) => {
        // if (config.data) {
        //     config.data.uuid = Math.random();
        // }

        if (config.url.indexOf("login") == -1 && mainStore.token != "") {
            // 统一使用 satoken / Authorization 与网关对接
            config.headers['satoken'] = mainStore.token;
            config.headers['Authorization'] = `Bearer ${mainStore.token}`;
        }

        if (mainStore.token === "") {
            var index = 0;
            for (var i = 0; i < excludeUrl.value.length; i++) {
                if (config.url.indexOf(excludeUrl.value[i]) != -1) {
                    index += 1
                }
            }
            if (index == 0) {
                // ElMessage.warning("用户未登录或连接超时,请重新登录！");
                backToLogin();
                return Promise.reject();
            }
        }

        return config
    },
    (error) => {
        ElMessage.warning("用户未登录或连接超时,请重新登录！");
        backToLogin();
        return Promise.reject()
    }
)

// 响应拦截器
request.interceptors.response.use(
    response => {
        // blob 响应（文件下载/预览）不解析 R 结构，直接返回
        if (response.config.responseType === 'blob') return response;
        // 优先按后端统一 R<T> 结构处理
        if (response.data && typeof response.data.code === 'number') {
            const code = response.data.code;
            if (code === 401 || code === 411) {
                ElMessage.error('用户未登录或连接超时,请重新登录！');
                mainStore.token = "";
                backToLogin();
                return Promise.reject(response);
            } else if (code !== 200) {
                if (response.data.msg) {
                    ElMessage.error(response.data.msg);
                }
                return Promise.reject(response);
            }
        }

        let isSuccessArr = ["not login", "token invalid", "user using"];
        if (isSuccessArr.indexOf(response.headers["is-success"]) > -1) {
            ElMessage.error('用户未登录或连接超时,请重新登录！');
            mainStore.token = ""
            backToLogin();
        } else {
            return response;
        }
    },
    error => {
        console.log('err' + error); // for debug
        // Message({
        //   message: error.message,
        //   type: 'error',
        //   duration: 5 * 1000
        // });
        return Promise.reject(error);
    }
);

//返回登录页
const backToLogin = () => {
    setTimeout(() => {
        // // 获取当前路径
        // let path = window.location.pathname;
        // if (path.indexOf("/login") == -1) {
        //     let pathlength = path.split('/').length;
        //     if (pathlength == 4) {
        //         setTimeout(() => {
        //             router.push("../login");
        //         }, 500);
        //     } else if (pathlength == 3) {
        //         setTimeout(() => {
        //             router.push("/login");
        //         }, 500);
        //     } else {
        //         setTimeout(() => {
        //             router.push("/login");
        //         }, 500);
        //     }
        // }
        router.push({ name: 'login' });
        location.reload();
    }, 2000);
}

export const moduleRequest = (moduleUrl) => (url, data, method) => {
    let jsondata = {
        headers: {
            'satoken': mainStore.token,
        }
    }
    //附件上传
    if (method == "file") {
        jsondata.headers["Content-Type"] = 'multipart/form-data';
    }
    //导出文件
    if (method == "blob") {
        jsondata["responseType"] = 'blob';
    }
    let baseUrl = '/LoginApi/';
    if (method == "get" && data != "") {
        return request.get(baseUrl + moduleUrl + url + "/" + data, jsondata);
    } else if (method == "get" && (data == "" || Object.keys(data).length === 0)) {
        return request.get(baseUrl + moduleUrl + url, jsondata);
    } else if (method == "put") {
        return request.put(baseUrl + moduleUrl + url, data, jsondata);
    } else {
        return request.post(baseUrl + moduleUrl + url, data, jsondata);
    }
}