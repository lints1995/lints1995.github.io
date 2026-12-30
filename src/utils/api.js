import { get, post } from "@/utils/request";

export const ApiLoginIn = async (data) => {
  return await post("/login", data);
};
export const ApiMonthStatistics = async (year) => {
  return await get("/app/statistics/month/list", {
    year
  });
};
export const ApiFundRecommendList = async () => {
  return await get("/app/fund/recommend/list");
};
export const ApiConfig = async () => {
  // 获取配置
  return await get("/app/config");
};
export const ApiConfigSave = async (data) => {
  // 保存配置
  return await post("/app/config/save", data);
};
export const ApiAlbumList = async () => {
  // 相册列表
  return await get("/app/album/list");
};
export const ApiAlbumDetail = async (data) => {
  // 相册详情
  return await post(`/app/album/detail/${data.id}`, {
    pass: data.pass
  });
};
export const ApiAlbumVerify = async (data) => {
  // 相册密码校验
  return await post(`/app/album/verify/pass/${data.id}`, {
    pass: data.pass
  });
};
