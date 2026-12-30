import dayjs from "dayjs";

export const FormatAmount = function (pNum) {
  if (pNum === 0 || pNum === null || pNum === undefined) return `￥${pNum}`;
  let result = [];
  let temp_arr = [];
  let counter = 0;
  let num = pNum || 0;
  let isNegativeNum = false;
  temp_arr = num.toString().split(".");
  num = temp_arr[0];
  let tmpNum = temp_arr[0];
  if (tmpNum < 0) {
    num = Math.abs(tmpNum).toString();
    isNegativeNum = true;
  } else {
    num = tmpNum;
  }
  num = num.split("");
  for (let i = num.length - 1; i >= 0; i--) {
    counter++;
    result.unshift(num[i]);
    if (!(counter % 3) && i != 0 && num[i] !== "-") {
      result.unshift(",");
    }
  }
  if (temp_arr.length == 2) {
    result.push("." + temp_arr[1]);
  }
  result = result.join("");
  let decimal = result.split(".")[1];
  if (decimal) {
    result = decimal.length === 1 ? `${result}0` : result;
  }
  return isNegativeNum ? `-￥${result}` : `￥${result}`;
};
export const SemicolonSplitStr = function (str) {
  // 分号截取字符串，不区分中英文输入
  if (!str) return [];
  const regex = /[;；]/g;
  return str.split(regex);
};

export const getImage = (imgPath) => {
  try {
    return new URL(`../images/${imgPath}`, import.meta.url).href;
  } catch (error) {
    console.warn(error);
  }
};
export const getRemoteImage = (imgPath) => {
  return `https://pic.lzcloud.cc/${imgPath}`;
};

export const getTimeAgo = (time, type = "day") => {
  // 获取多久之前
  const now = dayjs();
  const diff = now.diff(dayjs(time), type);
  if (diff <= 1) return "已更新";
  return `${diff} ${type === "week" ? "周" : "天"}之前`;
};

export const getUrlField = (field) => {
  let query = window.location.search.substring(1);
  let vars = query.split("&");
  for (let i = 0; i < vars.length; i++) {
    let params = vars[i].split("=");
    if (params[0] === field) {
      return params[1];
    }
  }
  return false;
};

export const getToken = () => {
  try {
    return localStorage.getItem("token") || "";
  } catch (error) {
    return null;
  }
};
export const getUserInfo = () => {
  try {
    const str = localStorage.getItem("userInfo") || "";
    if (!str) return null;
    return JSON.parse(str) || {};
  } catch (error) {
    return null;
  }
};
