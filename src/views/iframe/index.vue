<template>
  <PageLayout showNavBar :title="title">
    <iframe class="iframe-content" :src="url"></iframe>
  </PageLayout>
</template>
<script setup>
import { getUrlField } from "@/utils/tools";
import { ref, onMounted } from "vue";
import PageLayout from "@c/PageLayout";

const url = ref("");
const title = ref("");

onMounted(() => {
  url.value = getUrlField("url");
  title.value = getUrlField("title")
    ? decodeURI(getUrlField("title"))
    : "外部页面";
  document.title = title.value;
});
</script>
<style scoped>
.iframe-content {
  width: 100vw;
  height: 100dvh;
  border: none;
}
</style>
