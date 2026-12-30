<template>
  <PageLayout showNavBar title="相册">
    <div class="page">
      <div v-if="list.length > 0" class="album-page">
        <div class="album-grid">
          <div
            v-for="item in list"
            :key="item.id"
            class="album-item"
            @click="handleClick(item)"
          >
            <!-- 背景封面 -->
            <img class="album-cover" :src="item.coverUrl" alt="img" />
            <!-- 黑色遮罩层 -->
            <div class="album-mask"></div>
            <!-- 居中相册名 -->
            <div class="album-name">{{ item.name }}</div>
            <img
              v-if="item.isPass"
              class="lock"
              :src="getRemoteImage('/icons/lock.png')"
            />
          </div>
        </div>
      </div>
      <NoData v-else />
    </div>
  </PageLayout>
  <van-dialog
    v-model:show="isShow"
    title="请输入密码"
    :before-close="onBeforeClose"
    @confirm="onVerifyPass"
    @cancel="onCancel"
    show-cancel-button
  >
    <van-field
      v-model="pass"
      label="密码"
      placeholder="请输入密码"
      label-align="top"
  /></van-dialog>
</template>
<script setup>
import PageLayout from "@c/PageLayout";
import NoData from "@c/NoData";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { ApiAlbumList, ApiAlbumVerify } from "@/utils/api";
import { getRemoteImage } from "@/utils/tools";

const router = useRouter();
const list = ref([]);
const isShow = ref(false);
const pass = ref("");
const currentItem = ref(null);

onMounted(() => {
  list.value = [];
  getList();
});

const getList = async () => {
  try {
    const res = await ApiAlbumList();
    list.value = res;
  } catch (e) {
    list.value = [];
  }
};

const handleClick = (item) => {
  currentItem.value = item;
  if (item.isPass) {
    isShow.value = true;
    return;
  }
  goDetail(item);
};
const goDetail = (item) => {
  const passStr = item.pass ? `&pass=${item.pass}` : "";
  router.push(
    `/album/detail/${item.id}?name=${encodeURI(item.name)}${passStr}`
  );
};
const onBeforeClose = (action) => {
  if (action === "confirm") {
    return false; // 先不关，等接口结果
  }
  return true;
};
const onCancel = () => {
  isShow.value = false;
  pass.value = "";
  currentItem.value = {};
};
const onVerifyPass = async () => {
  try {
    if (!pass.value) return showToast("请输入密码");
    if (pass.value.length !== 6) return showToast("请输入正确密码");
    await ApiAlbumVerify({
      id: currentItem.value.id,
      pass: pass.value
    });
    goDetail({
      ...currentItem.value,
      pass: pass.value
    });
  } catch (err) {
    //
  }
};
</script>
<style scoped>
.page {
  width: 100%;
  height: auto;
}
.album-page {
  width: 100%;
  height: 100%;
  padding: 12px;
  padding: 12px 12px 24px; /* 底部留白 */
}

/* 两列严格平分 */
.album-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

/* 单项卡片：宽度跟随列宽，比例 2:3 */
.album-item {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3; /* 对应 200:300 */
  height: auto;
  border-radius: 8px;
  overflow: hidden;
  box-sizing: border-box;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s;
}

.album-item:active {
  transform: scale(0.97);
}

/* 背景封面 */
.album-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* 黑色遮罩层 */
.album-mask {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 2;
}

/* 居中相册名 */
.album-name {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 1px;
  text-align: center;
  padding: 0 12px;
  word-break: break-all;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
  z-index: 3;
}
.lock {
  position: absolute;
  width: 16px;
  height: 16px;
  z-index: 3;
  bottom: 0.12rem;
  right: 0.1rem;
}
:deep(.van-list__loading),
:deep(.van-list__finished-text) {
  padding: 20px 0 12px;
}
</style>
