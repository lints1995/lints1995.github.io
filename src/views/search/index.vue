<template>
  <PageLayout showNavBar title="搜索">
    <div class="page" @click="handleClick">
      <div
        class="bg-img-wrap"
        :style="{
          'background-image': `url(${getImage(bgUrl)})`
        }"
      />
      <div class="bg-img-mask" />
      <img
        :class="['update-icon', isLoadingWallpaper ? 'runRotateAni' : '']"
        id="img"
        @click="updateWallpaper"
        src="@img/windmill.svg"
        alt="update"
      />
      <div class="content">
        <div class="search-wrap">
          <figure
            class="title-img"
            @click.stop="handleClickIcon"
            v-if="currentEngine"
          >
            <img :src="getImage(currentEngine.icon)" alt="logo" />
          </figure>
          <input
            v-model="searchKey"
            placeholder="请输入..."
            class="input-item"
          />
          <ul class="engine-items-wrap" v-show="isShow">
            <li
              class="engine-item"
              v-for="(item, index) in engineLists"
              :key="index"
              @click.stop="handleClickSearch(item)"
            >
              <img :src="getImage(item.icon)" alt="logo" />
              <p>{{ item.name }}</p>
            </li>
          </ul>
          <ul class="relevant-items" v-show="isShowRelevant">
            <li
              v-for="(item, index) in relevantLists"
              @click.stop="handleSugClickSearch(item)"
              class="relevant-item"
              :key="index"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </PageLayout>
</template>
<script setup>
import { ref, onMounted, watchEffect } from "vue";
import { getImage } from "@/utils/tools";
import PageLayout from "@c/PageLayout";

const engineLists = ref([
  {
    id: 1,
    name: "百度",
    url: "https://www.baidu.com/s?word=",
    icon: "bd.webp"
  },
  {
    id: 2,
    name: "谷歌",
    url: "https://www.google.com/search?q=",
    icon: "gg.webp"
  },
  {
    id: 3,
    name: "GitHub",
    url: "https://github.com/search?q=",
    icon: "github.png"
  }
]);
const searchKey = ref("");
const url = ref("");
const urlSearch = ref("");
const currentEngine = ref(null);
const isShow = ref(false);
const isShowRelevant = ref(false);
const relevantLists = ref([]);
const bgUrl = ref("");
const timer = ref(null);
const isLoadingWallpaper = ref(false);
const currentWallpaperIndex = ref(0);
const wallpaperList = ref([
  "wallpaper/1924.webp",
  "wallpaper/3669.webp",
  "wallpaper/7503.webp",
  "wallpaper/11778.jpg"
]);

watchEffect(() => {
  urlSearch.value = `${url.value}${searchKey.value}`;
  if (!searchKey.value) {
    // 没有搜索值显示历史记录
    isShowRelevant.value = false;
    return;
  }
  handleSugSearch(searchKey.value);
});
onMounted(() => {
  if (localStorage.BG_URL) {
    bgUrl.value = localStorage.BG_URL;
  } else {
    getWallpaper();
  }
  currentEngine.value = localStorage.SEARCH_ENGINE
    ? JSON.parse(localStorage.SEARCH_ENGINE)
    : engineLists.value[0];
  url.value = currentEngine.value.url || engineLists[0].value.url;
  document.onkeydown = () => {
    const keyCode = window.event.keyCode;
    handleKeydown(keyCode);
  };
  handleCB();
  window.onbeforeunload = () => {
    searchKey.value = "";
  };
});

const handleClickSearch = (item) => {
  url.value = item.url;
  currentEngine.value = item;
  localStorage.SEARCH_ENGINE = JSON.stringify(currentEngine.value);
  urlSearch.value = `${url.value}${searchKey.value}`;
  isShow.value = false;
};
const handleSugClickSearch = (val) => {
  searchKey.value = val;
  urlSearch.value = `${url.value}${searchKey.value}`;
  window.location = urlSearch.value;
};
const handleSubmit = () => {
  if (!searchKey.value) return alert("请输入关键字搜索");
  window.location = urlSearch.value;
};
const handleClickIcon = () => {
  isShow.value = !isShow.value;
  isShowRelevant.value = false;
};
const handleClick = () => {
  isShow.value = false;
};
const handleSugSearch = (val) => {
  let script = document.createElement("script");
  script.type = "text/javascript";
  script.src =
    "https://suggestion.baidu.com/su?p=3&wd=" +
    val +
    "&ie=UTF-8&cb=window.baidu.sug";
  document.head.appendChild(script);
};
const handleCB = () => {
  //定义回调函数
  window.baidu = {
    sug: (res) => {
      relevantLists.value = res.s;
      if (!relevantLists.value) {
        isShowRelevant.value = false;
      } else {
        isShowRelevant.value = true;
      }
    }
  };
};
const handleKeydown = (keyCode) => {
  if (keyCode === 13) {
    // enter键
    handleSubmit(); //方法
  }
};
const getWallpaper = () => {
  if (timer.value) return;
  isLoadingWallpaper.value = true;
  const wallpaper = getIndex();
  bgUrl.value = wallpaperList.value[wallpaper];
  localStorage.BG_URL = bgUrl.value;
  timer.value = setTimeout(() => {
    isLoadingWallpaper.value = false;
    clearTimeout(timer.value);
    timer.value = null;
  }, 2000);
};
const updateWallpaper = () => {
  getWallpaper();
};
const getIndex = () => {
  const total = wallpaperList.value.length - 1;
  if (currentWallpaperIndex.value < total) {
    currentWallpaperIndex.value += 1;
  } else {
    currentWallpaperIndex.value = 0;
  }
  return currentWallpaperIndex.value;
};
</script>
<style scoped>
.page {
  position: relative;
  transition: all 0.3s linear;
  width: 100%;
  height: calc(100dvh - 46px);
}

.bg-img-wrap,
.content,
.bg-img-mask {
  position: absolute;
  width: 100%;
  height: calc(100dvh - 46px);
  top: 0;
  left: 0;
  overflow: hidden;
}
.content {
  z-index: 3;
}
.bg-img-mask {
  z-index: 2;
  background: rgba(0, 0, 0, 0.3);
}
.update-icon {
  width: 0.3rem;
  position: absolute;
  bottom: 0.2rem;
  right: 0.2rem;
  z-index: 4;
  cursor: pointer;
}

.bg-img-wrap {
  z-index: 1;
  background-size: cover;
  transition:
    background-image 0.3s,
    background-color 0.2s;
  will-change: background-image;
  background-position: 50%;
}
.runRotateAni {
  animation: rotateAni 2s infinite;
}
@keyframes rotateAni {
  100% {
    transform: rotate(360deg);
  }
}
.search-wrap {
  position: relative;
  width: 3.2rem;
  height: 0.5rem;
  border-radius: 8px;
  left: 50%;
  transform: translateX(-50%);
  border: 1px solid #dfdfdf;
  background: #fff;
  transition: border 0.2s linear;
  z-index: 999;
  margin-top: 20vh;
}
.title-img,
.input-item,
.engine-items-wrap {
  position: absolute;
}
.title-img {
  right: 0.1rem;
  width: 0.4rem;
  height: 0.4rem;
  margin: 0.04rem 0;
  border-radius: 100%;
  overflow: hidden;
}
.title-img > img {
  width: 0.4rem;
  height: 0.4rem;
}
.input-item {
  width: 2.6rem;
  height: 0.5rem;
  text-indent: 0.12rem;
  font-size: 0.14rem;
}
.engine-items-wrap {
  display: flex;
  width: 3.2rem;
  top: 0.55rem;
  justify-content: flex-start;
  flex-flow: row wrap;
  align-items: flex-start;
  border-radius: 8px;
  background: #fff;
}
.engine-item {
  width: 0.5rem;
  height: auto;
  margin: 0.1rem;
}
.engine-item > img {
  width: 100%;
  height: 0.5rem;
}
.engine-item > p {
  text-align: center;
  width: 100%;
  height: auto;
  font-size: 14px;
  word-break: break-all;
  line-height: 160%;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

.relevant-items {
  position: absolute;
  width: 3.16rem;
  height: auto;
  top: 0.55rem;
  overflow: auto;
  border-radius: 8px;
}
.relevant-item {
  height: 0.34rem;
  font-size: 16px;
  text-align: left;
  text-indent: 0.12rem;
  line-height: 0.34rem;
  cursor: pointer;
  background: #fff;
}
.search-wrap:hover {
  border: 1px solid transparent;
}
</style>
