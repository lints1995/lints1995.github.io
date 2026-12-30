import { createApp } from "vue";
import "@/styles/reset.css";
import "@/styles/common.css";
import "@/utils/rem.js";
import App from "./App.vue";
import router from "@/router";
import echarts from "@/utils/echarts";
import '@vant/touch-emulator';

const app = createApp(App);
app.config.globalProperties.echarts = echarts;
app.use(router).mount("#app");
