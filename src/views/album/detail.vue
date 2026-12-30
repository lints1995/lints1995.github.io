<template>
  <PageLayout showNavBar :title="title">
    <div class="page">
      <div v-if="allList.length > 0" class="album-page">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <div class="album-grid">
            <div
              v-for="item in list"
              :key="item.id"
              class="album-item"
              @click="handleClick(item)"
            >
              <!-- 背景封面 -->
              <img class="album-cover" :src="item.thumbUrl" alt="image" />
            </div>
          </div>
        </van-list>
      </div>
      <NoData v-else />
    </div>
  </PageLayout>
</template>

<script setup>
import PageLayout from "@c/PageLayout";
import NoData from "@c/NoData";
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { ApiAlbumDetail } from "@/utils/api";
import { getUrlField } from "@/utils/tools";

const route = useRoute();

const allList = ref([]); // 接口一次性返回的全部数据
const list = ref([]); // 当前已渲染的数据（前端分页切片）
const loading = ref(true); // 初始为 true，避免数据未就绪时 van-list 触发
const finished = ref(false);
const page = ref(1);
const pageSize = 10;
const id = ref("");
const pass = ref("");
const title = ref("");

onMounted(async () => {
  id.value = route.params.id;
  title.value = getUrlField("name") ? decodeURI(getUrlField("name")) : "相册";
  document.title = title.value;
  pass.value = route.query.pass;
  await getDetail();
  // 数据就绪后释放 loading，van-list 会自动检测并触发首次 @load
  loading.value = false;
});

const getDetail = async () => {
  try {
    const res = await ApiAlbumDetail({
      id: id.value,
      pass: pass.value
    });
    allList.value = res || [];
  } catch (err) {
    allList.value = [];
  }
};

// 前端分页：从 allList 中切片
const onLoad = () => {
  const start = (page.value - 1) * pageSize;
  const end = start + pageSize;
  const chunk = allList.value.slice(start, end);

  list.value.push(...chunk);

  if (list.value.length >= allList.value.length) {
    finished.value = true;
  } else {
    page.value++;
  }

  loading.value = false;
};

const handleClick = (item) => {
  // 用 allList 拿到全部图片
  const images = allList.value.map((el) => el.url);
  const startPosition = allList.value.findIndex((el) => el.id === item.id);
  if (startPosition === -1) return;
  showImagePreview({
    images,
    startPosition, // 从 0 开始，按 id 精确定位
    showIndex: true, // 显示页码
    closeable: false, // 隐藏关闭按钮
    loop: true, // 循环滑动
    closeOnClickOverlay: true
  });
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

:deep(.van-list__loading),
:deep(.van-list__finished-text) {
  padding: 20px 0 12px;
}
</style>
