const routes = [
  {
    path: "/",
    meta: {
      title: "首页"
    },
    component: () => import("@/views/home")
  },
  {
    path: "/search",
    meta: {
      title: "搜索"
    },
    component: () => import("@/views/search")
  },
  {
    path: "/month",
    meta: {
      title: "每月统计"
    },
    component: () => import("@/views/month")
  },
  {
    path: "/calendar",
    meta: {
      title: "统计日历"
    },
    component: () => import("@/views/calendar")
  },
  {
    path: "/compoundCalc",
    meta: {
      title: "复利计算器"
    },
    component: () => import("@/views/compoundCalc")
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/"
  }
];

export default routes;
