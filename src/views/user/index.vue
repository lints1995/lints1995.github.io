<template>
  <PageLayout title="我的" showTabbar showNavBar>
    <div class="page-wrap">
      <div class="page">
        <!-- 顶部用户信息 -->
        <header class="hero">
          <div class="user">
            <div class="avatar">
              <span class="avatar-text">{{ userName }}</span>
            </div>
            <!-- <h1 class="name">{{ userName }}</h1> -->
          </div>
        </header>

        <!-- 主体内容 -->
        <main class="content">
          <button class="logout-btn" type="button" @click="openLogoutDialog">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            退出登录
          </button>
        </main>
      </div>

      <!-- 退出确认弹窗 -->
      <transition name="mask">
        <div
          class="mask"
          v-if="showLogoutDialog"
          @click.self="closeLogoutDialog"
        >
          <div class="dialog" role="dialog" aria-modal="true">
            <div class="dialog-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </div>
            <h3>退出登录</h3>
            <p>确定要退出当前账号吗？</p>
            <div class="dialog-actions">
              <button
                class="btn-cancel"
                type="button"
                @click="closeLogoutDialog"
              >
                取消
              </button>
              <button class="btn-confirm" type="button" @click="confirmLogout">
                退出
              </button>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </PageLayout>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getUserInfo, getToken } from "@/utils/tools";
const router = useRouter();

const userName = ref("");
// 退出确认弹窗显隐
const showLogoutDialog = ref(false);

onMounted(() => {
  const userInfo = getUserInfo();
  const token = getToken();
  if (userInfo && token) {
    userName.value = userInfo.name;
  } else {
    router.push("/login");
  }
});

const openLogoutDialog = () => {
  showLogoutDialog.value = true;
};
const closeLogoutDialog = () => {
  showLogoutDialog.value = false;
};
// 确认退出
const confirmLogout = () => {
  localStorage.removeItem("userInfo");
  localStorage.removeItem("token");
  closeLogoutDialog();
  router.replace("/");
  showToast("退出登录成功");
};
</script>
<style scoped>
.page-wrap {
  display: flex;
  justify-content: center;
  height: calc(100dvh - 46px - 60px);
}

/* ========== 页面容器（移动端优先） ========== */
.page {
  position: relative;
  width: 100%;
  height: auto;
  background: var(--bg);
  display: flex;
  flex-direction: column;
}
/* ========== 顶部主色区域 ========== */
.hero {
  position: relative;
  padding: 64px 24px 56px;
  background: linear-gradient(
    140deg,
    var(--primary-light) 0%,
    var(--primary) 45%,
    var(--primary-deep) 100%
  );
  border-radius: 0 0 32px 32px;
  overflow: hidden;
  animation: fade-down 0.6s var(--ease-out) both;
}

/* 装饰：柔和光斑，让主色有呼吸感 */
.hero::before,
.hero::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
  pointer-events: none;
}
.hero::before {
  width: 240px;
  height: 240px;
  top: -96px;
  right: -64px;
}
.hero::after {
  width: 150px;
  height: 150px;
  bottom: -60px;
  left: -44px;
  background: rgba(255, 255, 255, 0.1);
}

.user {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* ========== 头像 ========== */
.avatar {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  border: 4px solid rgba(255, 255, 255, 0.9);
  background: linear-gradient(150deg, #fff3c2, #ffe27a);
  box-shadow: var(--shadow-avatar);
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  overflow: hidden; /* 圆形裁剪，防止长文字溢出头像边界 */
  animation: pop-in 0.55s 0.15s var(--ease-out) both;
}

/* 头像文字：过长时在圆形内自动截断显示省略号 */
.avatar-text {
  font-size: 34px;
  font-weight: 700;
  color: #a97e00;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.name {
  margin: 16px 0 0; /* 覆盖 h1 浏览器默认 margin */
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--on-primary);
  animation: fade-up 0.55s 0.24s var(--ease-out) both;
}

/* ========== 内容区 ========== */
.content {
  flex: 1;
  padding: 28px 16px calc(20px + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
}

/* 退出登录：白卡按钮，文字用普通色而非危险色（与项目规范一致） */
.logout-btn {
  margin-top: auto;
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 16px;
  background: var(--card);
  box-shadow: var(--shadow-card);
  color: var(--ink);
  font-size: 16px;
  font-weight: 500;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    background 0.15s ease;
  animation: fade-up 0.55s 0.4s var(--ease-out) both;
}
.logout-btn:active {
  transform: scale(0.98);
  background: #faf8ef;
}
.logout-btn svg {
  width: 18px;
  height: 18px;
  color: #6b6656;
}

/* ========== 退出确认弹窗（v-if + transition 控制） ========== */
.mask {
  position: fixed;
  inset: 0;
  z-index: 10;
  background: rgba(28, 22, 4, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
}
.mask-enter-active,
.mask-leave-active {
  transition: opacity 0.25s ease;
}
.mask-enter-from,
.mask-leave-to {
  opacity: 0;
}

.dialog {
  width: 300px;
  background: var(--card);
  border-radius: var(--radius-lg);
  padding: 28px 24px 20px;
  text-align: center;
  transition: transform 0.25s var(--ease-out);
}
.mask-enter-from .dialog,
.mask-leave-to .dialog {
  transform: translateY(14px) scale(0.96);
}

.dialog-icon {
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  border-radius: 50%;
  background: #fff6d6;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c79100;
}
.dialog-icon svg {
  width: 24px;
  height: 24px;
}

.dialog h3 {
  margin: 0; /* 覆盖 h3 浏览器默认 margin */
  font-size: 17px;
  font-weight: 600;
}
.dialog p {
  margin: 8px 0 0; /* 覆盖 p 浏览器默认 margin */
  font-size: 13px;
  color: var(--ink-2);
  line-height: 1.6;
}

.dialog-actions {
  margin-top: 22px;
  display: flex;
  gap: 12px;
}
.dialog-actions button {
  flex: 1;
  height: 44px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-family: inherit;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    filter 0.15s ease;
}
.dialog-actions button:active {
  transform: scale(0.97);
  filter: brightness(0.96);
}
.btn-cancel {
  background: #f4f2ea;
  color: var(--ink-2);
  font-weight: 500;
}
.btn-confirm {
  background: var(--primary);
  color: var(--on-primary);
  font-weight: 700;
  box-shadow: 0 6px 16px rgba(254, 212, 50, 0.45);
}

/* ========== 轻提示（v-if + transition 控制） ========== */
.toast {
  position: fixed;
  z-index: 20;
  left: 50%;
  bottom: 96px;
  transform: translate(-50%, 0);
  background: rgba(30, 26, 10, 0.86);
  color: #fff;
  font-size: 13px;
  padding: 10px 20px;
  border-radius: 999px;
  pointer-events: none;
}
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s var(--ease-out);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
