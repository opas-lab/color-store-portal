import axios from "axios";
import { showLoading, hideLoading } from "./loading";
import { ElMessage } from "element-plus";
let errormessage = "";
declare module "axios" {
  interface AxiosInstance {
    (config: AxiosRequestConfig): Promise<any>;
  }
}
console.log(import.meta.env.VITE_API_URL, import.meta.env.VITE_BASE_API);
//创建axios的一个实例
const instance = axios.create({
  // baseURL: import.meta.env.VITE_BASE_API, //'/store/api'
  withCredentials: true, //允许携带cookie
  // timeout: 5000, //设置超时
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json;charset=utf-8",
  },
});

//请求拦截器
instance.interceptors.request.use(
  (config: any) => {
    // showLoading({
    //   lock: true,
    //   text: "加载中",
    //   background: "rgba(0, 0, 0, 0.7)",
    // });
    return config;
  },
  error => {
    // setTimeout(() => {
    //   hideLoading();
    // }, 200);
    ElMessage.error(error);
    Promise.reject(error);
  }
);

//响应拦截器
instance.interceptors.response.use(
  response => {
    // setTimeout(() => {
    //   hideLoading();
    // }, 200);
    if (response.data.code === 200) {
      return response.data.data;
    } else {
      ElMessage.error(response.data.message);
    }
    return response.data;
  },
  error => {
    console.log(error, "----错误信息");
    //响应错误
    if (error.response && error.response.status) {
      const status = error.response.status;
      switch (status) {
        case 400:
          errormessage = "请求错误";
          break;
        case 401:
          errormessage = "请求错误";
          break;
        case 404:
          errormessage = "请求地址出错";
          break;
        case 408:
          errormessage = "请求超时";
          break;
        case 500:
          errormessage = "服务器内部错误!";
          break;
        case 501:
          errormessage = "服务未实现!";
          break;
        case 502:
          errormessage = "网关错误!";
          break;
        case 503:
          errormessage = "服务不可用!";
          break;
        case 504:
          errormessage = "网关超时!";
          break;
        case 505:
          errormessage = "HTTP版本不受支持";
          break;
        default:
          errormessage = "请求失败";
      }
      ElMessage.error(errormessage);
      // setTimeout(() => {
      //   hideLoading();
      // }, 200);
      return Promise.reject(error);
    } else {
      ElMessage.error(error.message || "请求出错啦~");
      return Promise.reject(error);
    }
  }
);

export default instance;
