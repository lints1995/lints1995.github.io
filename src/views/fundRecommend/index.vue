<template>
  <PageLayout showNavBar title="自选">
    <div class="items">
      <div class="item" v-for="(item, index) in data" :key="index">
        <van-swipe-cell>
          <div>
            <div class="item-title">{{ item.name }}</div>
            <div class="item-content">
              <div class="center">
                <div class="text-wrap">
                  <div class="label">估值等级</div>
                  <div class="value" v-if="item.evaType === 'unsort'">-</div>
                  <div
                    v-else
                    class="value"
                    :style="{
                      color:
                        item.evaType === EvaEnum.high.value
                          ? '#F56C6C'
                          : item.evaType === EvaEnum.mid.value
                            ? '#E6A23C'
                            : '#67C23A'
                    }"
                  >
                    {{ EvaEnum[item.evaType].text }}
                  </div>
                </div>
                <div class="text-wrap">
                  <div class="label">PE</div>
                  <div class="value">{{ item.pe }}</div>
                </div>
                <div class="text-wrap">
                  <div class="label">PE百分位</div>
                  <div class="value">{{ item.pe_percentile }}%</div>
                </div>
                <div class="text-wrap">
                  <div class="label">PB</div>
                  <div class="value">{{ item.pb }}</div>
                </div>
                <div class="text-wrap">
                  <div class="label">PB百分位</div>
                  <div class="value">{{ item.pb_percentile }}%</div>
                </div>
                <div class="text-wrap">
                  <div class="label">低于历史</div>
                  <div class="value">
                    {{ item.ratio ? `${item.ratio.toFixed(2)}%` : "-" }}
                  </div>
                </div>
                <div class="text-wrap">
                  <div class="label">推荐操作</div>
                  <div
                    class="value"
                    :style="{
                      color:
                        item.noticeType === FundNoticeEnum.buy.value
                          ? '#67C23A' // 买入
                          : item.noticeType === FundNoticeEnum.sell.value
                            ? '#F56C6C' // 卖出
                            : '#999' // 持有
                    }"
                  >
                    {{
                      item.noticeType === FundNoticeEnum.buy.value
                        ? `${item.notice}(&#9733;${item.buyLevel}) ${FormatAmount(
                            item.low_buy_amount
                          )}`
                        : item.notice
                    }}
                  </div>
                </div>
                <div class="text-wrap">
                  <div class="label">更新日期</div>
                  <div class="value">
                    {{ item.date }}
                    <span style="color: #999; font-size: 14px">{{
                      WeekTextEnum[
                        dayjs(`${dayjs().year()}-${item.date}`).day()
                      ]
                    }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </van-swipe-cell>
      </div>
    </div>
  </PageLayout>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { ApiFundRecommendList } from "@/utils/api";
import { EvaEnum, FundNoticeEnum, WeekTextEnum } from "@/utils/enum";
import dayjs from "dayjs";
import { FormatAmount } from "@/utils/tools";
import PageLayout from "@c/PageLayout";

const data = ref([]);

onMounted(() => {
  getList();
});
const getList = async () => {
  try {
    data.value = await ApiFundRecommendList();
  } catch (err) {
    data.value = [];
  }
};
</script>
<style scoped>
.items {
  width: 100%;
  height: auto;
  padding: 0.12rem 0.12rem 40px 0.12rem;
}

.item {
  background: #fff;
  box-shadow: 0 0 10px #dfdfdf;
  border-radius: 8px;
  padding: 0.12rem;
  margin-bottom: 10px;
}

.item-title {
  width: 100%;
  height: auto;
  text-align: center;
  padding: 0.02rem 0 0.08rem 0;
  font-size: 16px;
  font-weight: bold;
  color: rgba(51, 51, 51, 1);
}
.item-content {
  display: flex;
}
.center {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.12rem;
  flex-grow: 1;
  flex-basis: 0;
}

.text-wrap {
  min-width: 0.6rem;
}

.right {
  display: flex;
  align-items: center;
  width: 0.6rem;
  height: 100%;
  text-align: center;
}

.record-text {
  width: 100%;
  height: auto;
  color: #67c23a;
  font-size: 14px;
}
.sell-text {
  width: 100%;
  height: auto;
  color: rgb(245, 108, 108);
  font-size: 14px;
}
.label {
  font-size: 14px;
  font-weight: bold;
  color: rgba(51, 51, 51, 1);
}

.value {
  font-size: 14px;
  color: rgba(102, 102, 102, 1);
}

.popup-content {
  padding: 0.24rem 0 0.32rem 0;
  text-align: center;
}

.btn-group {
  display: flex;
  width: 86%;
  margin: 0 auto 0.32rem auto;
  gap: 0.24rem;
}

.btn {
  flex: 1;
}

.title {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  margin-top: 0.16rem;
}

.form-item {
  display: flex;
  justify-content: center;
  padding: 0.12rem 0 0 0;
}

.form-item-label {
  font-size: 14px;
  margin-right: 0.12rem;
}
</style>
