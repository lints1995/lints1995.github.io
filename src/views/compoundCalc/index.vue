<template>
  <PageLayout showNavBar title="复利计算器">
    <div class="page">
      <!-- ========== 参数表单 ========== -->
      <van-form>
        <van-field
          v-model="form.principal"
          type="number"
          label="投入金额"
          placeholder="请输入投入金额"
          input-align="right"
          clearable
        >
          <template #extra><span class="unit">元</span></template>
        </van-field>

        <van-field
          v-model="form.feeRate"
          type="number"
          label="每年磨损"
          placeholder="请输入年费率"
          input-align="right"
          clearable
        >
          <template #extra><span class="unit">%/年</span></template>
        </van-field>

        <van-field
          v-model="form.annualReturn"
          type="number"
          label="年化收益"
          placeholder="请输入年化收益率"
          input-align="right"
          clearable
        >
          <template #extra><span class="unit">%/年</span></template>
        </van-field>

        <van-field
          v-model="form.years"
          type="digit"
          label="投资年限"
          placeholder="1 ~ 60"
          input-align="right"
          clearable
        >
          <template #extra><span class="unit">年</span></template>
        </van-field>
      </van-form>
      <!-- ========== 计算按钮 ========== -->
      <div class="action">
        <van-button class="button" type="primary" block round @click="calculate"
          >计算</van-button
        >
      </div>

      <!-- ========== 计算结果（点击计算后才显示） ========== -->
      <template v-if="result">
        <div class="summary">
          <div class="summary-title">计算结果</div>
          <div v-if="formModified" class="modified-tip">
            参数已修改，请重新点击「计算」更新结果
          </div>

          <div class="summary-row">
            <span class="label">最终总金额</span>
            <span class="value primary"
              >{{ formatMoney(result.finalValue) }} 元</span
            >
          </div>

          <div class="summary-row">
            <span class="label">累计磨损</span>
            <span class="value danger"
              >{{ formatMoney(result.totalFee) }} 元</span
            >
          </div>

          <div class="summary-row">
            <span class="label">累计磨损比例</span>
            <span class="value">{{ formatPercent(result.dragRatio) }}</span>
          </div>

          <van-divider :style="{ margin: '10px 0' }" />

          <div class="summary-row highlight">
            <span class="label">每月可取</span>
            <span class="value"
              >{{ formatMoney(result.monthlyWithdraw) }} 元</span
            >
          </div>
          <div class="tip">每月可取 = 最终总金额 × 4% ÷ 12</div>
        </div>

        <!-- ========== 每年详情（整体默认折叠） ========== -->
        <div class="detail">
          <div class="detail-title" @click="detailExpanded = !detailExpanded">
            <div class="summary-title">每年详情</div>
            <span class="detail-action">
              {{ detailExpanded ? "收起" : "展开查看" }}
              <van-icon :name="detailExpanded ? 'arrow-up' : 'arrow-down'" />
            </span>
          </div>

          <div v-show="detailExpanded" class="detail-body">
            <van-collapse v-model="activeNames">
              <van-collapse-item
                v-for="row in result.rows"
                :key="row.year"
                :name="row.year"
                :title="`第 ${row.year} 年`"
                :value="`期末 ${formatMoney(row.end)} 元`"
              >
                <van-cell
                  title="年初金额"
                  :value="`${formatMoney(row.start)} 元`"
                />
                <van-cell
                  title="年化后金额（扣费前）"
                  :value="`${formatMoney(row.afterGrowth)} 元`"
                />
                <van-cell
                  title="当年磨损"
                  :value="`-${formatMoney(row.fee)} 元`"
                  class-name="fee-cell"
                />
                <van-cell
                  title="年末金额（扣费后）"
                  :value="`${formatMoney(row.end)} 元`"
                  class-name="end-cell"
                />
              </van-collapse-item>
            </van-collapse>
          </div>
        </div>
      </template>

      <!-- ========== 未计算时的占位 ========== -->
      <van-empty v-else description="填写参数后点击「计算」" />
    </div>
  </PageLayout>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import PageLayout from "@c/PageLayout";

/* ---------------- 表单数据 ---------------- */
const form = reactive({
  principal: "100000", // 投入金额（元）
  feeRate: "0.6", // 每年磨损（%）→ 0.6 表示 0.6%
  annualReturn: "10", // 年化收益（%）→ 10 表示 10%
  years: "10" // 投资年限
});

/* ---------------- 计算结果（点击计算才赋值） ---------------- */
const result = ref(null);

/* ---------------- 交互状态 ---------------- */
const activeNames = ref([]); // 各年份折叠项
const detailExpanded = ref(false); // 「每年详情」整体展开状态
const formSnapshot = ref(""); // 计算时的参数快照

/* ---------------- 工具函数 ---------------- */
const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
};

const formatMoney = (v) => {
  if (!Number.isFinite(v)) return "0";
  return Math.round(v).toLocaleString("zh-CN");
};

const formatPercent = (v) => `${(v * 100).toFixed(2)}%`;

/* ---------------- 参数是否已修改（相对于上次计算） ---------------- */
const formModified = computed(
  () => !!result.value && JSON.stringify(form) !== formSnapshot.value
);

/* ---------------- 核心计算 ---------------- */
function calculate() {
  const p = Math.max(0, num(form.principal));
  const f = Math.max(0, num(form.feeRate)) / 100;
  const r = num(form.annualReturn) / 100;
  const y = Math.min(Math.max(Math.floor(num(form.years)), 0), 60);

  const rows = [];
  let balance = p;
  for (let i = 1; i <= y; i++) {
    const start = balance;
    const afterGrowth = start * (1 + r); // 年化后（扣费前）
    const fee = afterGrowth * f; // 当年磨损
    const end = afterGrowth - fee; // 年末金额
    rows.push({ year: i, start, afterGrowth, fee, end });
    balance = end;
  }

  const finalValue = rows.length ? rows[rows.length - 1].end : p;
  const totalFee = rows.reduce((s, row) => s + row.fee, 0);
  const dragRatio = y > 0 ? 1 - Math.pow(1 - f, y) : 0;
  const monthlyWithdraw = (finalValue * 0.04) / 12;

  result.value = { rows, finalValue, totalFee, dragRatio, monthlyWithdraw };

  // 重置折叠状态 & 记录参数快照
  activeNames.value = [];
  detailExpanded.value = false;
  formSnapshot.value = JSON.stringify(form);
}
</script>

<style scoped>
.page {
  width: 100%;
  height: auto;
  padding: 0.12rem;
  overflow-y: auto;
}

.unit {
  color: #969799;
  font-size: 14px;
}

/* 计算按钮 */
.action {
  margin: 16px;
}

/* 结果概览卡片 */
.summary {
  /* margin: 0 16px 12px; */
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.summary-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.modified-tip {
  margin-bottom: 8px;
  padding: 6px 10px;
  border-radius: 6px;
  background: rgba(255, 152, 0, 0.12);
  color: #ff9800;
  font-size: 12px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 15px;
}

.summary-row .label {
  color: #646566;
}

.summary-row .value {
  color: #323233;
  font-weight: 600;
}

.summary-row .value.primary {
  color: var(--primary, #1989fa);
  font-size: 18px;
}

.summary-row .value.danger {
  color: #ee0a24;
}

.summary-row.highlight .label {
  color: #323233;
  font-weight: 600;
}

.summary-row.highlight .value {
  color: var(--primary, #1989fa);
  font-size: 20px;
}

.tip {
  margin-top: 6px;
  font-size: 12px;
  color: #969799;
  text-align: right;
}

/* 每年详情 */
.detail {
  margin: 16px 0;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

/* 详情头部可点击 */
.detail-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  font-size: 16px;
  font-weight: 600;
  color: #323233;
  cursor: pointer;
  user-select: none;
}

.detail-title:active {
  background: #f7f8fa;
}

.detail-action {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 400;
  color: var(--primary, #1989fa);
}

/* 展开后的年份列表 */
.detail-body {
  padding-bottom: 8px;
}

/* 磨损金额红色 */
:deep(.fee-cell .van-cell__value) {
  color: #ee0a24;
}

/* 年末金额加粗 */
:deep(.end-cell .van-cell__value) {
  font-weight: 600;
  color: #323233;
}
.button {
  height: 40px;
  border-radius: 8px;
  margin-top: 32px;
  background: var(--primary);
  box-shadow: 0 6px 16px rgba(254, 212, 50, 0.45);
}
:deep(.van-button__text) {
  font-size: 16px;
  font-weight: 700;
  color: var(--on-primary);
}
</style>
