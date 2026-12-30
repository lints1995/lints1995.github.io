<template>
  <PageLayout showNavBar title="定投设置">
    <div class="amount-wrap">
      <van-tabs
        style="margin-bottom: 16px"
        v-model:active="detail.method"
        type="card"
        @change="onChangeMethod"
      >
        <!-- color="var(--primary)" -->
        <van-tab title="按周" name="week"></van-tab>
        <van-tab title="按月" name="month"></van-tab>
      </van-tabs>
      <van-field
        v-model="detail.total"
        input-align="right"
        label="总金额"
        placeholder="请输入总金额"
        type="number"
        :min="0"
        :clearable="true"
        @update:model-value="onChangeTotal"
      >
        <template #extra>
          <div style="color: #969799; margin-left: 6px">万元</div>
        </template>
      </van-field>
      <van-field
        v-model="detail.year"
        input-align="right"
        label="定投时长"
        placeholder="请输入定投时长,推荐1.5年"
        type="number"
        :min="1"
        :clearable="true"
        @update:model-value="onChangeYear"
      >
        <template #extra>
          <div style="color: #969799; margin-left: 6px">年</div>
        </template>
      </van-field>
      <van-field
        v-model="detail.number"
        input-align="right"
        label="定投只数"
        placeholder="请输入单次同时定投只数"
        type="number"
        :min="1"
        :clearable="true"
        @update:model-value="onChangeNumber"
      >
        <template #extra>
          <div style="color: #969799; margin-left: 6px">只</div>
        </template>
      </van-field>
      <van-cell
        title="单次定投"
        :value="`${FormatAmount(detail.minAmount)}&nbsp;~&nbsp;${FormatAmount(
          detail.maxAmount
        )}`"
        :title-style="{ flex: 0.4 }"
      />
      <van-cell
        title="预估投入"
        :value="FormatAmount(detail.estimateAmount)"
        :label="`每${detail.method === 'week' ? '周' : '月'}定投${
          detail.number ?? 0
        }只，时长${detail.year ?? 0}年计算`"
        label-class="label-class"
      />
      <van-button
        :class="['button', disabled ? 'disabled' : '']"
        type="primary"
        size="large"
        :disabled="disabled"
        :loading="disabled"
        @click="onSave"
      >
        保存
      </van-button>
    </div>
  </PageLayout>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { FormatAmount } from "@/utils/tools";
import { ApiConfig, ApiConfigSave } from "@/utils/api";
import PageLayout from "@c/PageLayout";

const disabled = ref(false);
const detail = ref({
  method: "week",
  total: 0,
  year: 1.5,
  number: 1,
  minAmount: 0,
  maxAmount: 0,
  estimateAmount: 0
});

onMounted(() => {
  getDetail();
});
const getDetail = async () => {
  const { buyAmountData } = await ApiConfig();
  buyAmountData.year = buyAmountData.year ?? 1.5;
  detail.value = buyAmountData ?? {};
};
const onChangeMethod = (value) => {
  detail.value.method = value;
  calcAmount();
};
const onChangeYear = (value) => {
  detail.value.year = value;
  calcAmount();
};
const onChangeNumber = (value) => {
  detail.value.number = value;
  calcAmount();
};
const onChangeTotal = () => {
  calcAmount();
};
const calcAmount = () => {
  // 计算每层定投金额和每年预估总投入
  if (!detail.value.number || !detail.value.year) {
    detail.value.minAmount = 0;
    detail.value.maxAmount = 0;
    detail.value.estimateAmount = 0;
    return;
  }
  const minRatio = 0.8; // 最小定投比例
  const maxRatio = 1.2; // 最大定投比例
  const perMonthNum = detail.value.method === "week" ? 4 : 1; // 每月定投次数
  const total = Math.round(detail.value.total * 10000);
  const perAmount = Math.round(
    total / perMonthNum / detail.value.number / 12 / detail.value.year
  ); // 定投金额计算，按每月4次，同时定投4只，2年时间来计算单周定投金额
  detail.value.minAmount = Math.round(perAmount * minRatio);
  detail.value.maxAmount = Math.round(perAmount * maxRatio);
  const median = (detail.value.minAmount + detail.value.maxAmount) / 2;
  detail.value.estimateAmount = Math.round(
    median * perMonthNum * detail.value.number * 12 * detail.value.year
  ); // 预估总投入
};
const onSave = async () => {
  try {
    disabled.value = true;
    calcAmount();
    await ApiConfigSave(detail.value);
    showToast("保存成功");
    getDetail();
  } catch (e) {
    showToast("保存失败");
    disabled.value = false;
  } finally {
    setTimeout(() => {
      disabled.value = false;
    }, 1000);
  }
};
</script>
<style scoped>
.amount-wrap {
  position: relative;
  width: 90%;
  height: auto;
  background: #fff;
  border-radius: 8px;
  padding: 24px 12px;
  box-shadow: 0 0 10px #dfdfdf;
  left: 50%;
  top: 5vw;
  transform: translateX(-50%);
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
.disabled {
  background: #efefef;
  border: #efefef;
  color: var(--ink-3);
  cursor: not-allowed;
}
</style>
