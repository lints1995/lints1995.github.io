import axios from "axios";
import router from "@/router";
import { getToken } from "@/utils/tools";

const baseURL = import.meta.env.VITE_APP_BASE_API;
// 创建axios实例
const instance = axios.create({
  withCredentials: true,
  baseURL, // 设置基础URL
  timeout: 5000 // 设置请求超时时间
});

export const get = function (url, params) {
  return new Promise((resolve, reject) => {
    instance
      .get(url, { params })
      .then((response) => resolve(response.data.data))
      .catch((error) => reject(error));
  });
};
export const post = function (url, data) {
  return new Promise((resolve, reject) => {
    instance
      .post(url, data)
      .then((response) => resolve(response.data.data))
      .catch((error) => reject(error));
  });
};
export const put = function (url, data) {
  return new Promise((resolve, reject) => {
    instance
      .put(url, data)
      .then((response) => resolve(response.data.data))
      .catch((error) => reject(error));
  });
};
export const del = function (url, data) {
  return new Promise((resolve, reject) => {
    instance
      .delete(url, data)
      .then((response) => resolve(response.data.data))
      .catch((error) => reject(error));
  });
};
export const patch = function (url, data) {
  return new Promise((resolve, reject) => {
    instance
      .patch(url, data)
      .then((response) => resolve(response.data.data))
      .catch((error) => reject(error));
  });
};
instance.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.authorization = `Bearer ${token}`;
  }
  return config;
});

instance.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code === 403 || res.code === 401) {
      // 登录失效
      localStorage.removeItem("userInfo");
      localStorage.removeItem("token");
      router.replace("/login");
      showToast("登录失败");
      return response;
    }
    if (res.code !== 200) return showToast(res.message);
    return response;
  },
  (err) => {
    showToast(err.message);
    Promise.reject(err.response);
  }
);
