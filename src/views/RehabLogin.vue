<template>
  <div class="page">
    <!-- 背景遮罩 -->
    <div class="bg-mask"></div>

    <!-- 悬浮顶部栏：工具条 + 标题/导航（透明玻璃态） -->
    <div class="float-bar">

      <!-- Header：Logo + 标题 + 导航同一行 -->
      <header class="header">
        <div class="header-inner">
          <div class="brand">
            <div class="logo">
              <img src="../assets/logo.png" alt="系统Logo" />
            </div>

            <div class="titles">
              <h1 class="title-cn">远程康复训练与评估服务网</h1>
            </div>
          </div>

          <!-- 5个导航：B方案 router.push -->
          <nav class="nav">
            <button class="nav-btn" type="button" @click="goStroke">关注中风</button>
            <button class="nav-btn" type="button" @click="goAbout">关于我们</button>
            <button class="nav-btn" type="button" @click="goRegister">会员注册</button>
            <button class="nav-btn" type="button" @click="goProducts">产品及服务</button>
            <button class="nav-btn" type="button" @click="goContact">联系我们</button>
          </nav>
        </div>
      </header>
    </div>

    <!-- 主体：卡片居中偏下（不拉长页面） -->
    <main class="main">
      <section class="login" aria-label="login-card">
        <h2 class="login-title">用户登录</h2>
        <p class="login-tip">请输入账号密码进入系统</p>

        <div class="field">
          <label class="label">用户名</label>
          <input v-model.trim="form.username" type="text" placeholder="请输入用户名" />
        </div>

        <div class="field">
          <label class="label">密码</label>
          <input v-model="form.password" type="password" placeholder="请输入密码" />
        </div>

        <button class="login-btn" type="button" @click="onLogin">
          登录系统
        </button>

        <div v-if="error" class="error">{{ error }}</div>
      </section>
    </main>

    <!-- 底部版权：按截图完整 -->
    <footer class="footer">
      <div>版权所有：西安力邦康远德医疗科技有限公司</div>
      <div class="record">陕公网安备 61019002003584号</div>
      <div class="record">陕ICP备2025071636号-1</div>
      <div class="copyright">Copyright © 2025-2030</div>
    </footer>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { login } from "@/api/login";
import MD5 from "crypto-js/md5";

const router = useRouter();

const form = reactive({
  username: "",
  password: "",
});

const loading = ref(false);
const errorMsg = ref("");
// template 里用的是 error，这里做个别名，避免 undefined
const error = errorMsg;

async function onLogin() {
  try {
    errorMsg.value = "";
    loading.value = true;
    const result = await login({
      username: form.username,
      password: form.password,
    });

    // 1) 判断成功
    if (String(result?.Flag) !== "1") {
      alert(result?.Msg || "账号或密码错误");
      loading.value = false;
      return;
    }

    // 2) 存储（对齐老系统字段，后续页面能直接复用）
    sessionStorage.setItem("result", JSON.stringify(result));
    sessionStorage.setItem("username", form.username);

    // ✅ 老系统部分接口需要 username + md5(password) 做校验（例如 get_comment）
    // 这里在登录成功后统一保存，避免后续页面取不到导致“空响应/短字符串”
    sessionStorage.setItem("password_md5", MD5(String(form.password || "")).toString());

    // 老系统有些页面用 md5 后的 password 再去请求
    // 如果后端没返回，就自己存一份 md5（更稳）
    // 注意：如果你 login.js 内部没暴露 md5，这里可不存也行
    // sessionStorage.setItem("password_md5", MD5(form.password).toString());

    if (result?.DoctorName) sessionStorage.setItem("DoctorName", result.DoctorName);
    if (result?.patientList) sessionStorage.setItem("PatientList", JSON.stringify(result.patientList));

    // 3) 分流跳转：type=2 医生，type=4 病人（来自你旧 login.js）
    const type = String(result?.type ?? "");

    if (type === "2") {
      loading.value = false;
      router.push("/app/doctor");   // ✅ 改成你的医生端入口
      return;
    }

    if (type === "4") {
      loading.value = false;
      router.push("/app/patient");  // ✅ 改成你的病人端入口
      return;
    }

    alert(`登录成功，但返回 type=${type} 未配置跳转`);
    loading.value = false;
  } catch (e) {
    console.error(e);
    alert("登录失败：网络或服务器错误");
    loading.value = false;
  }
}


/* ===== 顶部导航跳转（B方案） ===== */
function goStroke() {
  router.push("/stroke");
}
function goAbout() {
  router.push("/about");
}
function goRegister() {
  router.push("/register");
}
function goProducts() {
  router.push("/products");
}
function goContact() {
  router.push("/contact");
}
</script>

<style scoped>
/* ===== 背景 ===== */
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  position: relative;
  background-image: url("../assets/login-hero.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
  "PingFang SC", "Microsoft YaHei", sans-serif;
  color: #0b1b33;
}

/* 背景遮罩：更深一点（你要求的） */
.bg-mask {
  position: fixed;
  inset: 0;
  background: linear-gradient(
      180deg,
      rgba(170, 195, 235, 0.92),
      rgba(190, 212, 245, 0.92),
      rgba(215, 232, 255, 0.95)
  );
  z-index: 0;
}

.page > * {
  position: relative;
  z-index: 1;
}

/* ===== 悬浮顶部栏（工具条 + header） ===== */
.float-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 30;

  background: rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.45);
}

/* 工具条：保留两个功能 */

.topbar-inner a {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}
.topbar-inner a:hover {
  text-decoration: underline;
}
.sep {
  margin: 0 10px;
  color: #64748b;
}

/* Header：不缩小，保持正常尺寸 */
.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Brand：logo + title */
.brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logo {
  width: 60px;
  height: 60px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(199, 219, 243, 0.95);
  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo img {
  max-width: 44px;
  max-height: 44px;
}

.title-cn {
  margin: 0;
  font-size: 24px;
  font-weight: 650;
  letter-spacing: 1px;
}


/* 导航：与“登录系统”按钮同主色 */
.nav {
  display: flex;
  gap: 12px;
}
.nav-btn {
  padding: 8px 16px;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.nav-btn:hover {
  filter: brightness(1.05);
}

/* ===== 主体：不拉长页面，卡片偏下用 translateY ===== */
.main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;

  /* 给固定悬浮栏让位：工具条 + header */
  padding-top: 120px;
  padding-left: 16px;
  padding-right: 16px;
  padding-bottom: 10px;
}

/* 登录卡片 */
.login {
  width: 380px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 18px;
  padding: 28px;
  border: 1px solid rgba(199, 219, 243, 0.95);
  box-shadow: 0 30px 70px rgba(15, 23, 42, 0.28);

  /* 关键：偏下但不改变布局高度，不会把页面拉长 */
  transform: translateY(44px);
}

.login-title {
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 800;
}
.login-tip {
  margin: 0 0 18px;
  font-size: 13px;
  color: #475569;
}

/* 输入框严格对齐 */
.field {
  margin-bottom: 14px;
}
.label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
}
.field input {
  width: 100%;
  height: 44px;
  box-sizing: border-box;
  border-radius: 12px;
  border: 1px solid #c7dbf3;
  padding: 0 12px;
  font-size: 14px;
  outline: none;
  background: rgba(255,255,255,0.98);
}
.field input:focus {
  border-color: #60a5fa;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 44px;
  margin-top: 10px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}
.login-btn:hover {
  filter: brightness(1.05);
}

.error {
  margin-top: 12px;
  color: #dc2626;
  font-size: 13px;
}

/* 底部版权：按原图完整 */
.footer {
  text-align: center;
  font-size: 13px;
  color: #0b1b33;
  padding: 14px 0 26px;
}
.footer .record {
  margin-top: 4px;
}
.footer .copyright {
  margin-top: 6px;
  color: #334155;
}

/* 小屏：导航先隐藏（后续可以做折叠菜单） */
@media (max-width: 980px) {
  .nav {
    display: none;
  }
  .login {
    width: min(380px, calc(100vw - 32px));
    transform: translateY(34px);
  }
}
</style>
