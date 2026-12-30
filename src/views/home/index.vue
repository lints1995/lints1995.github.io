<template>
  <PageLayout title="首页" showTabbar showNavBar>
    <div class="page">
      <nav class="menu-card">
        <div
          class="menu-item"
          v-for="(item, index) in items"
          :key="item.icon"
          :style="{ animationDelay: 0.38 + index * 0.06 + 's' }"
          @click="onClick(item)"
        >
          <div class="menu-icon">
            <img :src="item.icon" alt="icon" />
          </div>
          <span class="menu-title">{{ item.title }}</span>
        </div>
      </nav>
    </div>
  </PageLayout>
</template>

<script setup>
import { getImage, getToken, getRemoteImage } from "@/utils/tools";
import { useRouter } from "vue-router";
import PageLayout from "@c/PageLayout";

const router = useRouter();

const items = [
  {
    title: "搜索",
    path: "/search",
    isLogin: false,
    icon: getImage("search.png")
  },
  {
    title: "相册",
    path: "/album",
    icon: getImage("album.png"),
    isLogin: false
  },
  {
    title: "指数",
    path: `/iframe?url=https://danjuanfunds.com/djmodule/value-center&title=${encodeURI(
      "指数"
    )}`,
    isLogin: false,
    icon: getImage("index.png")
  },
  {
    title: "自选",
    path: "/fundRecommend",
    icon: getImage("self_selected.png"),
    isLogin: true
  },
  {
    title: "定投设置",
    path: "/amount",
    icon: getImage("fixed_set.png"),
    isLogin: true
  },

  {
    title: "每月统计",
    path: "/month",
    icon: getImage("month.png"),
    isLogin: true
  },
  {
    title: "复利计算器",
    path: "/compoundCalc",
    icon: getRemoteImage("/icons/calc.png"),
    isLogin: false
  },
  {
    title: "Choice",
    path: "https://choice.lzcloud.cc",
    icon: getRemoteImage("/icons/6.png"),
    isLogin: false
  },
  {
    title: "小亦的故事",
    path: "",
    icon: getRemoteImage("/icons/12.png"),
    isLogin: false
  }
];
const onClick = (item) => {
  if (item.isLogin) {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }
  }
  if (item.path.includes("http")) {
    window.location.href = item.path;
    return;
  }
  router.push(item.path);
};
</script>

<style scoped>
.page {
  width: 100%;
  height: auto;
  padding: 12px;
  margin-bottom: 58px;
  overflow-y: auto;
  animation: fade-up 0.55s 0.32s var(--ease-out) both;
}
/* 每个菜单独立成块：4 列小卡片，间距呼吸感 */
.menu-card {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.1rem;
}
.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; /* 正方形内垂直居中 */
  aspect-ratio: 1; /* 高宽 1:1，随列宽自适应，保持块面统一 */
  background: var(--card);
  border-radius: 8px;
  box-shadow: var(--shadow-card);
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
  animation: fade-up 0.5s var(--ease-out) both;
}
.menu-item:active {
  transform: scale(0.94);
  box-shadow: 0 2px 8px rgba(72, 58, 8, 0.08);
}
/* 图标底座：浅金色圆角方块，与弹窗图标/头像配色呼应 */
.menu-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
}
.menu-icon img {
  width: 100%;
  height: 100%;
  display: block;
}
.menu-title {
  font-size: 12px;
  font-weight: 500;
  color: var(--ink);
  padding-top: 6px;
}
</style>
