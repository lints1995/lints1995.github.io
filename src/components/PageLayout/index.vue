<template>
  <div class="page-layout">
    <van-nav-bar
      v-if="showNavBar"
      ref="navBarRef"
      safe-area-inset-top
      placeholder
      border
      fixed
      clickable
      :title="title"
      z-index="999"
      @click-left="onClickLeft"
    >
      <template v-if="!notShowBack" #left>
        <van-icon v-if="hasBack" name="arrow-left" size="22" color="#666" />
        <van-icon v-else name="wap-home-o" size="22" color="#666" />
      </template>
    </van-nav-bar>
    <div
      :class="[
        'page-body',
        showNavBar && showTabbar
          ? 'height1'
          : showNavBar
            ? 'height2'
            : 'height3'
      ]"
    >
      <slot></slot>
    </div>
    <van-tabbar
      v-if="showTabbar"
      ref="tabbarRef"
      fixed
      border
      placeholder
      safe-area-inset-bottom
      route
      active-color="var(--primary)"
    >
      <van-tabbar-item icon="wap-home-o" to="/">首页</van-tabbar-item>
      <van-tabbar-item icon="contact-o" to="/user">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const props = defineProps({
  showNavBar: {
    type: Boolean,
    default: false
  },
  showTabbar: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: "标题"
  }
});
const hasBack = ref(false);

const notShowBack = computed(
  () => route.path === "/" || route.path === "/user"
);

onMounted(() => {
  hasBack.value = !!window.history.state?.back;
});

const onClickLeft = () => {
  if (hasBack.value) {
    router.back();
  } else {
    router.replace("/");
  }
};
</script>

<style scoped>
.page-layout {
  width: 100%;
  height: 100vh; /* 固定一屏 */
  height: 100dvh;
  overflow: hidden; /* 组件本身不滚动 */
}

/* 中间区域：占满剩余高度，不滚动、不干预外部 */
.page-body {
  width: 100%;
  overflow-y: auto; /* 组件本身不滚动，滚动交给外部 */
  overflow-x: hidden;
}

/* Vant 样式覆盖 */
.page-layout :deep(.van-tabbar) {
  --van-tabbar-height: 0.6rem;
}

.page-layout :deep(.van-tabbar-item__icon) {
  margin-bottom: 0;
}

.page-layout :deep(.van-nav-bar__title) {
  font-size: 16px;
  font-weight: bold;
  letter-spacing: 1px;
}

:deep(.van-tabbar-item__text),
:deep(.van-icon) {
  font-weight: bold;
}
.height1 {
  height: calc(100dvh - 46px - 60px);
}
.height2 {
  height: calc(100dvh - 46px);
}
.height3 {
  height: 100dvh;
}
</style>
