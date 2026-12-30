const routes = [
  {
    path: "/",
    meta: {
      title: "首页"
    },
    component: () => import("@/views/home")
  },
  {
    path: "/user",
    meta: {
      title: "我的"
    },
    component: () => import("@/views/user")
  },
  {
    path: "/login",
    meta: {
      title: "登录"
    },
    component: () => import("@/views/login")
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
    path: "/fundRecommend",
    meta: {
      title: "推荐操作"
    },
    component: () => import("@/views/fundRecommend")
  },
  {
    path: "/amount",
    meta: {
      title: "定投设置"
    },
    component: () => import("@/views/amount")
  },
  {
    path: "/iframe",
    component: () => import("@/views/iframe")
  },
  {
    path: "/album",
    meta: {
      title: "相册"
    },
    component: () => import("@/views/album")
  },
  {
    path: "/compoundCalc",
    meta: {
      title: "复利计算器"
    },
    component: () => import("@/views/compoundCalc")
  },
  {
    path: "/album/detail/:id",
    component: () => import("@/views/album/detail")
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/"
  }
];

export default routes;
