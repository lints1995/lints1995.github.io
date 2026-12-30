<template>
  <div class="login-wrap">
    <div class="login">
      <van-form ref="formRef">
        <van-cell-group inset>
          <van-field
            v-model="account"
            name="账号"
            label="账号"
            label-width=".32rem"
            placeholder="账号"
            label-align="right"
            :rules="[{ required: true, message: '请填写账号' }]"
          />
          <van-field
            v-model="pass"
            type="password"
            label-width=".32rem"
            name="密码"
            label="密码"
            placeholder="密码"
            label-align="right"
            :rules="[{ required: true, message: '请填写密码' }]"
          />
        </van-cell-group>
      </van-form>
      <div class="btn" @click="onLogin">登录</div>
    </div>
  </div>
</template>
<script setup>
import { ApiLoginIn } from "@/utils/api";
import { ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
const account = ref("");
const pass = ref("");
const formRef = ref();

const onLogin = async () => {
  try {
    await formRef.value.validate();
    const res = await ApiLoginIn({
      account: account.value,
      pass: pass.value
    });
    localStorage.setItem("userInfo", JSON.stringify(res));
    localStorage.setItem("token", res.token);
    showToast("登录成功");
    router.go(-1);
  } catch (err) {}
};
</script>

<style scoped>
.login-wrap {
  width: 100vw;
  height: 100vh;
  background: url("@img/bg.jpeg") no-repeat;
  background-size: cover;
}
.login {
  position: absolute;
  width: 90%;
  height: auto;
  top: 46%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 0.32rem 0 0 0;
  border-radius: 8px;
  background: #fff;
}
.btn {
  width: 64%;
  height: 45px;
  font-size: 16px;
  background: #1989fa;
  color: #fff;
  border-radius: 8px;
  text-align: center;
  line-height: 45px;
  margin: 32px auto;
}
</style>
