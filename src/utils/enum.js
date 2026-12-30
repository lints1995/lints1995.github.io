// 估值等级
export const EvaEnum = {
  low: {
    value: "low",
    text: "偏低"
  },
  mid: {
    value: "mid",
    text: "适中"
  },
  high: {
    value: "high",
    text: "偏高"
  }
};

export const FundNoticeEnum = {
  buy: {
    value: "buy",
    text: "买入"
  },
  sell: {
    value: "sell",
    text: "卖出"
  },
  hold: {
    value: "hold",
    text: "持有"
  }
};
export const WeekTextEnum = [
  "星期天",
  "星期一",
  "星期二",
  "星期三",
  "星期四",
  "星期五",
  "星期六"
];
export const LOW_BUY_RATIO_70 = 70; // 低估买入值，在没有高低估评估时使用
