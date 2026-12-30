<template>
  <PageLayout showNavBar title="每月统计">
    <div class="content">
      <div class="title-wrap">
        <img
          class="full-screen-icon"
          @click="onFull"
          src="@img/full_screen.png"
        />
        <div class="detail" @click="onCalendar">月历</div>
      </div>
      <div id="category"></div>
    </div>
    <div class="items">
      <div class="title-category">
        <h1 class="title-text" style="margin-bottom: 12px">最新数据</h1>
      </div>
      <div class="item">
        <label>最新时间：</label>
        <span>{{ currentMonthData.month }}</span>
      </div>
      <div class="item">
        <label>总投金额：</label>
        <span>{{ FormatAmount(currentMonthData.total) }}</span>
      </div>
      <div class="item">
        <label>当前金额：</label>
        <span :class="[getTextColor()]">{{
          FormatAmount(currentMonthData.currentTotal)
        }}</span>
      </div>
      <div class="item">
        <label>盈利金额：</label>
        <span :class="[getTextColor()]">
          {{ FormatAmount(currentMonthData.profitAmount) }}
        </span>
      </div>
      <div class="item">
        <label>盈利比率：</label>
        <span :class="[getTextColor()]">
          {{ currentMonthData.profitRatio }}%
        </span>
      </div>
    </div>
    <!-- 全屏展示图表 -->
    <div v-show="showFullCategory" class="full-wrap">
      <img
        class="cancel-full-screen"
        @click="onCancelFull"
        src="@img/cancel_full_screen.png"
      />
      <div class="full-rotate">
        <div id="fullCategory"></div>
      </div>
    </div>
  </PageLayout>
</template>
<script setup>
import { useRouter } from "vue-router";
import { onMounted, ref, getCurrentInstance } from "vue";
import { FormatAmount } from "@/utils/tools";
import PageLayout from "@c/PageLayout";
import { getYearData, flattenYearData } from "@/utils/getData";

const router = useRouter();
const { proxy } = getCurrentInstance();
const echarts = proxy.echarts;
const showFullCategory = ref(false);
const categoryData = ref([]);
const allData = ref({});
const currentMonthData = ref({
  month: "-",
  total: 0,
  currentTotal: 0,
  profitAmount: 0,
  profitRatio: 0
});

onMounted(() => {
  init();
});
const init = async function () {
  try {
    allData.value = {};
    categoryData.value = [];
    const res = await getYearData();
    const data = flattenYearData(res);
    if (!data) return;
    const resReverse = {};
    const keys = Object.keys(data).reverse();
    keys.forEach((key) => {
      resReverse[key] = data[key];
    });
    allData.value = resReverse;
    for (const key in allData.value) {
      if (Object.hasOwnProperty.call(allData.value, key)) {
        categoryData.value.push({
          value: Number(allData.value[key].profitAmount),
          itemStyle: {
            color: getColorText(allData.value[key].profitAmount)
          }
        });
      }
    }
    currentMonthData.value = Object.values(resReverse)[0];
    drawCategory();
  } catch (err) {
    allData.value = {};
    categoryData.value = [];
  }
};
const drawCategory = () => {
  const categoryChart = echarts.init(document.getElementById("category"));
  const option = {
    dataZoom: [
      {
        type: "slider",
        show: false,
        end: parseInt((12 / categoryData.value.length) * 100),
        start: 0,
        bottom: 0,
        height: 40,
        left: "center",
        zoomLock: false
      }
    ],
    grid: {
      left: "1%",
      top: "30px",
      width: "95%",
      height: "260px",
      containLabel: true
    },
    tooltip: {
      trigger: "axis",
      formatter: (params) => {
        const p = params[0];
        const currentData = allData.value[p.name];
        return `
            <p class="tip-title">${currentData.month}</p>
            <p class="total">${FormatAmount(
              getMoneyVal(currentData.currentTotal)
            )}</p>
            <p class="tip-text" style='color:${getColorText(
              currentData.profitAmount
            )}'}>${FormatAmount(currentData.profitAmount)}</p>
            <p class="tip-text" style='color:${getColorText(
              currentData.profitRatio
            )}'}>(
              ${currentData.profitRatio}%)</p>`;
      },
      textStyle: {
        align: "center"
      }
    },
    xAxis: {
      type: "category",
      data: Object.keys(allData.value),
      offset: 10
    },
    yAxis: {
      type: "value"
    },
    series: [
      {
        data: categoryData.value,
        type: "bar"
      }
    ]
  };
  categoryChart.setOption(option);
};
const initFullCategory = () => {
  const categoryChart = echarts.init(document.getElementById("fullCategory"));
  const option = {
    dataZoom: [
      {
        type: "slider",
        show: categoryData.value.length > 0,
        end: parseInt((24 / categoryData.value.length) * 100),
        start: 0,
        bottom: "14px",
        width: getDeviceSize().height * 0.95 + "px",
        height: 40,
        left: getDeviceSize().height * 0.02 + "px",
        zoomLock: false
      }
    ],
    grid: {
      left: getDeviceSize().height * 0.02 + "px",
      containLabel: true,
      top: "10px",
      width: getDeviceSize().height * 0.96 + "px"
    },
    tooltip: {
      trigger: "axis",
      formatter: (params) => {
        const p = params[0];
        const currentData = allData.value[p.name];
        return `
            <p class="tip-title">${currentData.month}</p>
            <p class="total">${FormatAmount(
              getMoneyVal(currentData.currentTotal)
            )}</p>
            <p class="tip-text" style='color:${getColorText(
              currentData.profitAmount
            )}'}>${FormatAmount(currentData.profitAmount)}</p>
            <p class="tip-text" style='color:${getColorText(
              currentData.profitRatio
            )}'}>(
              ${currentData.profitRatio}%)</p>`;
      },
      textStyle: {
        align: "center"
      }
    },
    xAxis: {
      type: "category",
      data: Object.keys(allData.value),
      offset: 5
    },
    yAxis: {
      type: "value"
    },
    series: [
      {
        data: categoryData.value,
        type: "bar"
      }
    ]
  };
  categoryChart.setOption(option);
};
const getDeviceSize = () => {
  const body = document.body;
  return {
    width: body.clientWidth,
    height: body.clientHeight
  };
};
const getColorText = (val) => {
  return val > 0 ? "#ff6700" : val < 0 ? "#38ae84" : "";
};
const getMoneyVal = (val) => {
  if (typeof val === "string") {
    val = Number(val);
  }
  return val ? val.toFixed(2) : 0;
};
const onCalendar = () => {
  router.push("/calendar");
};
const onFull = () => {
  showFullCategory.value = true;
  initFullCategory();
};
const onCancelFull = () => {
  showFullCategory.value = false;
};
const getTextColor = () => {
  const diffValue =
    currentMonthData.value.total - currentMonthData.value.currentTotal;
  return diffValue < 0 ? "just" : diffValue > 0 ? "negative" : "default";
};
</script>
<style scoped>
#category {
  width: 95vw;
  height: 300px;
  margin: 0 auto;
}
#fullCategory {
  width: 100vh;
  height: 100vw;
}
.full-wrap {
  position: fixed;
  width: 100%;
  height: 100vh;
  top: 0;
  background: #fff;
  z-index: 999;
}
.full-rotate {
  width: 100%;
  height: 100vw;
  transform: rotate(90deg);
}
.content {
  width: 100%;
  height: auto;
  background: #fff;
  padding: 8px 0 18px 0;
}
.desc {
  padding: 12px 20px;
  background: #fff;
  font-size: 16px;
  line-height: 120%;
  color: #777;
}
.des-content {
  font-size: 14px;
  line-height: 180%;
  font-size: 14px;
  padding-left: 10px;
}
.dialog-title {
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  color: #666;
}
.label-title {
  display: block;
  padding: 8px 0 4px 0;
  font-weight: bold;
  font-size: 14px;
}
.time {
  font-size: 14px;
  color: rgb(102, 102, 102);
  text-align: center;
  margin-top: 6px;
}
.no-data {
  width: 140px;
  height: 140px;
  margin: 80px auto;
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
.van-ellipsis {
  font-size: 16px;
}
.van-picker__confirm {
  color: #666;
}

.van-dialog {
  border-radius: 8px;
}
.title-category {
  text-align: center;
}
.title-text,
.title-category-icon {
  display: inline-block;
  vertical-align: middle;
  font-size: 16px;
}
.title-text {
  font-size: 16px;
  font-weight: 600;
}
.detail {
  cursor: pointer;
  color: #ff6700;
}

.span-des {
  display: flex;
  width: 100%;
}
.span-index,
.span-des {
  display: block;
  line-height: 180%;
  font-size: 14px;
}
.items {
  padding: 12px;
  background: #fff;
  margin: 0.1rem;
  border-radius: 8px;
  box-shadow: 0 0 10px #dfdfdf;
}
.item {
  padding: 2px 4px;
}
.item > span,
.item > label {
  font-size: 12px;
}
.item > label {
  color: rgba(51, 51, 51, 1);
  font-weight: bold;
}
.item > span {
  color: rgba(102, 102, 102, 1);
}

.item-time {
  color: rgba(51, 51, 51, 1);
  font-size: 14px;
  text-align: left;
  font-weight: bold;
  padding-bottom: 5px;
}

.full-screen,
.cancel-full-screen {
  position: absolute;
  width: 20px;
  height: 20px;
  cursor: pointer;
}
.full-screen {
  left: 0.1rem;
  top: 0.45rem;
  z-index: 998;
}
.cancel-full-screen {
  top: 0.1rem;
  right: 0.1rem;
  z-index: 999;
}
.full-screen-icon {
  width: 20px;
  height: 20px;
}
.title-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.12rem;
}
</style>
