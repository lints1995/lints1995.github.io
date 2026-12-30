// src/utils/dataLoader.js
import dayjs from "dayjs";

const START_YEAR = 2021;
const BASE = import.meta.env.BASE_URL; // 开发 '/'，构建 '/仓库名/'

// 内部：生成年份列表 2021 → 当前年
function getAllYears() {
  const endYear = dayjs().year();
  const years = [];
  for (let y = START_YEAR; y <= endYear; y++) years.push(y);
  return years;
}

// 内部：请求单年数据
async function fetchYear(year) {
  const res = await fetch(`${BASE}data/${year}.json`);
  if (!res.ok) throw new Error(`${year}.json 加载失败 (${res.status})`);
  return { year, data: await res.json() };
}

/**
 * 获取年份数据
 * @param {number} [year] - 年份；不传则返回所有年份数据（升序）
 * @returns {Promise<{year:number,data:any}|Array<{year:number,data:any}>>}
 */
export async function getYearData(year) {
  const endYear = dayjs().year();

  // 传了年份：只取该年
  if (year !== undefined && year !== null) {
    if (!Number.isInteger(year) || year < START_YEAR || year > endYear) {
      throw new Error(`年份无效: ${year}（有效范围 ${START_YEAR}-${endYear}）`);
    }
    return fetchYear(year);
  }

  // 不传年份：取全部年份，升序返回
  const results = await Promise.allSettled(getAllYears().map(fetchYear));
  return results
    .filter((r) => r.status === "fulfilled")
    .map((r) => r.value)
    .sort((a, b) => a.year - b.year);
}

/**
 * 展开按年数据，按月份升序
 * @param {Array<{year:number, data:Object}>|{year:number, data:Object}} input
 *        传 getYearData() 的返回值，或单年的 {year, data}
 * @returns {Array<{month:string, data:any}>}
 */
/**
 * 展开按年数据，返回以月份为 key 的对象，按月份升序
 * @param {Array<{year:number,data:Object}>|{year:number,data:Object}} input
 * @returns {Record<string, Object>}
 *          形如 { '2021-09': {month, total, currentTotal, ...}, '2021-10': {...}, ... }
 */
export function flattenYearData(input) {
  const list = Array.isArray(input) ? input : [input];
  const merged = {};

  for (const item of list) {
    if (!item?.data) continue;
    // 直接合并内层对象，key 就是月份字符串，value 是该月完整数据
    Object.assign(merged, item.data);
  }

  // 按月份升序，拼 '-01' 保证 dayjs 按 ISO 日期解析
  const sorted = Object.entries(merged).sort(
    ([a], [b]) => dayjs(`${a}-01`).valueOf() - dayjs(`${b}-01`).valueOf()
  );

  return Object.fromEntries(sorted);
}
