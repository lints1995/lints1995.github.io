<template>
  <PageLayout showNavBar title="月历">
    <div class="calendar-box">
      <div class="calendar-title">
        <h1 class="calendar-date" @click="onShowDatePicker">
          {{ selectedYear[0] }}
        </h1>
      </div>
      <div class="calendar-items">
        <div
          :class="[
            'calendar-item',
            item.date === clickMonth ? 'active' : '',
            item.styleBg
          ]"
          v-for="(item, index) in currentYearData"
          :key="index"
          @click="handleClickItem(item)"
        >
          <div class="calendar-text">{{ index += 1 }}</div>
          <span class="add-status just-bg" v-if="Number(item.totalAdd)"
            >存</span
          >
          <span
            class="reduce-status negative-bg"
            v-if="Number(item.totalReduce)"
            >取</span
          >
        </div>
      </div>

      <div class="detail-box" v-if="clickMonth">
        <div class="text-items" v-if="haveData()">
          <div class="text-item">
            <p class="text-title">总投金额：</p>
            <p class="text-value">{{ FormatAmount(currentMonthData.total) }}</p>
          </div>
          <div class="text-item">
            <p class="text-title">当前金额：</p>
            <p :class="['text-value', currentMonthData.style]">
              {{ FormatAmount(currentMonthData.currentTotal) }}
            </p>
          </div>
          <div class="text-item">
            <p class="text-title">盈利金额：</p>
            <p :class="['text-value', currentMonthData.style]">
              {{ FormatAmount(currentMonthData.profitAmount) }}
            </p>
          </div>
          <div class="text-item">
            <p class="text-title">盈利比率：</p>
            <p :class="['text-value', currentMonthData.style]">
              {{ currentMonthData.profitRatio }}%
            </p>
          </div>
          <div class="text-item">
            <p class="text-title">月存金额：</p>
            <p
              :class="[
                'text-value',
                currentMonthData.totalAdd > 0 ? 'just' : 'default'
              ]"
            >
              {{ FormatAmount(currentMonthData.totalAdd) }}
            </p>
          </div>
          <div class="text-item">
            <p class="text-title">月取金额：</p>
            <p
              :class="[
                'text-value',
                currentMonthData.totalReduce > 0 ? 'negative' : 'default'
              ]"
            >
              {{ currentMonthData.totalReduce > 0 ? "-" : ""
              }}{{ FormatAmount(currentMonthData.totalReduce) }}
            </p>
          </div>
          <div class="text-item text-m">
            <p class="text-titles">存取说明：</p>
            <p class="text-values" v-if="currentMonthData.totalChangeDesc">
              <span
                class="text-value-item"
                v-for="(str, i) in SemicolonSplitStr(
                  currentMonthData.totalChangeDesc
                )"
                :key="i"
                >{{ str }}</span
              >
            </p>
            <p class="text-value" v-else>暂无</p>
          </div>
        </div>
        <div v-if="!haveData()" class="no-data">
          <img src="@img/no_data.png" alt="暂无数据" />
          <p>暂无数据</p>
        </div>
      </div>
    </div>

    <!-- 日历 -->
    <van-popup v-model:show="isShowDatePicker" round position="bottom">
      <van-picker
        title="选择年份"
        show-toolbar
        :columns="yearArr"
        v-model="selectedYear"
        @confirm="onConfirm"
        @cancel="onCancel"
      />
    </van-popup>
  </PageLayout>
</template>

<script setup>
// import { ApiMonthStatistics } from "@/utils/api";
import { getYearData, flattenYearData } from "@/utils/getData";
import { onMounted, ref } from "vue";
import dayjs from "dayjs";
import { FormatAmount, SemicolonSplitStr } from "@/utils/tools";
import PageLayout from "@c/PageLayout";

const yearArr = ref([]);
const selectedYear = ref([]);
const clickMonth = ref("");
const currentMonthData = ref({});
const currentYearData = ref([]);
const isShowDatePicker = ref(false);

onMounted(() => {
  init();
});
const init = () => {
  getSelectYear();
  getCurrentYearData();
};
const getCurrentYearData = async () => {
  try {
    const res = await getData(selectedYear.value[0]);
    await generateCalendar(res);
    clickMonth.value = "";
    handleClickItem({
      date: dayjs().subtract(1, "month").format("YYYY-MM")
    });
  } catch (err) {
    //
  }
};
const getData = async (yearMonth) => {
  try {
    const res = await getYearData(yearMonth);
    if (!res.data) return false;
    return res.data;
  } catch (err) {
    return false;
  }
};
const generateCalendar = async (res) => {
  currentYearData.value = [];
  for (let i = 1; i <= 12; i++) {
    const element = res[getYearMonth(i)];
    currentYearData.value.push({
      ...element,
      date: getYearMonth(i),
      styleBg: !element
        ? ""
        : Number(element.profitAmount) === 0
          ? "default-bg"
          : Number(element.profitAmount) < 0
            ? "negative-bg"
            : "just-bg",
      style: !element
        ? ""
        : Number(element.profitAmount) === 0
          ? "default"
          : Number(element.profitAmount) < 0
            ? "negative"
            : "just"
    });
  }
};
const getYearMonth = (val) => {
  const Month = String(val).length < 2 ? `0${val}` : val;
  return `${selectedYear.value[0]}-${Month}`;
};
const getSelectYear = () => {
  // 初始化选择年份
  const startYear = 2021;
  const endYear = Number(dayjs().format("YYYY"));
  for (let i = startYear; i <= endYear; i++) {
    yearArr.value.push({
      value: i,
      text: i
    });
  }
  selectedYear.value = [endYear];
};
const haveData = () => {
  return currentMonthData.value ? currentMonthData.value.style : null;
};
const handleClickItem = (item) => {
  clickMonth.value = clickMonth.value !== item.date ? item.date : "";
  currentMonthData.value = getCurrentMonthData(clickMonth.value);
};
const getCurrentMonthData = (yearMonth) => {
  const data = currentYearData.value.find((el) => el.date === yearMonth);
  return data ? data : null;
};
const onShowDatePicker = () => {
  isShowDatePicker.value = true;
};
const onConfirm = ({ selectedValues }) => {
  selectedYear.value = selectedValues;
  getCurrentYearData();
  onCancel();
};
const onCancel = () => {
  isShowDatePicker.value = false;
};
</script>
<style scoped>
.calendar-box {
  display: block;
  width: calc(100% - 0.2rem);
  height: auto;
  background: #fff;
  border-radius: 8px;
  padding: 0 0.1rem 0.1rem 0.1rem;
  margin: 0.1rem 0.1rem 0 0.1rem;
  box-shadow: 0 0 10px #dfdfdf;
}
.detail-box {
  display: inline-block;
  width: calc(100% - 0.2rem);
  height: auto;
  background: #fff;
  margin: 0.12rem 0.1rem 0.1rem 0.1rem;
  border-top: 1px dashed #dfdfdf;
  padding-top: 0.04rem;
}
.calendar-title {
  width: 100%;
  height: auto;
  padding: 10px 0;
  text-align: center;
}
.calendar-date {
  font-size: 16px;
  text-align: center;
}
.calendar-items {
  display: flex;
  flex-flow: row wrap;
  justify-content: space-evenly;
}
.calendar-item {
  flex-shrink: 0;
  position: relative;
  width: 23%;
  height: 60px;
  border-radius: 4px;
  margin: 0.025rem 0;
  transition: all 0.2s linear;
  box-shadow: 0 0 10px #efefef;
}

.calendar-text {
  text-align: center;
  width: 100%;
  height: 60px;
  line-height: 60px;
  font-weight: 500;
  font-size: 16px;
  transition: font-size 0.1s linear;
}
.add-status,
.reduce-status {
  position: absolute;
  font-size: 12px;
  line-height: 100%;
  padding: 2px;
  border: 1px solid #fff;
  border-radius: 2px;
}
.add-status {
  top: 4px;
  left: 4px;
}
.reduce-status {
  bottom: 4px;
  left: 4px;
}
.no-data {
  width: 140px;
  height: auto;
  margin: 50px auto 20px auto;
}
.no-data > img {
  width: 100%;
  height: auto;
}
.no-data > p {
  width: 100%;
  height: auto;
  text-align: center;
  padding: 12px 0;
  color: #999;
}
.text-item {
  display: flex;
  align-items: center;
  padding: 2px 0;
}
.text-title,
.text-value {
  display: inline-block;
  vertical-align: middle;
  font-size: 12px;
}

.text-title {
  color: #333;
  font-weight: bold;
}
.text-titles {
  flex-shrink: 0;
  color: #333;
  font-weight: bold;
}
.text-titles,
.text-values {
  display: inline-block;
  vertical-align: top;
  font-size: 12px;
}
.text-value {
  color: #666;
}
.text-value-item {
  display: inline-block;
  width: 2.2rem;
  word-break: break-all;
  word-wrap: break-word;
  color: #999;
  font-size: 12px;
}
.negative-bg {
  background: #38ae84;
  color: #fff;
}
.just-bg {
  background: #ff6700;
  color: #fff;
}
.default-bg {
  background: #aaa;
  color: #fff;
}
.high {
  color: #546fc6;
}
.active {
  background: rgb(124, 124, 124);
  color: #fff;
}
.active > .calendar-text {
  font-size: 20px;
}
.text-m {
  align-items: flex-start;
}
</style>
