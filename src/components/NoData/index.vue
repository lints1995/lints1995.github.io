<template>
  <div class="no-data">
    <img class="icon" :src="getRemoteImage('/icons/no-data.png')" />
    <div class="text">暂无数据</div>
  </div>
</template>
<script setup>
import { getRemoteImage } from "@/utils/tools";
</script>
<style scoped>
.no-data {
  margin-top: 2rem;
  text-align: center;
}
.icon {
  width: 0.8rem;
  height: 0.8rem;
}
.text {
  color: #666;
  font-size: 0.12rem;
}
</style>
