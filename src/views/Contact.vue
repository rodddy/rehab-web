<template>
  <div class="page">
    <!-- 顶部：工具条 + 标题导航（与其它页一致） -->
    <div class="float-bar">
      <header class="header">
        <div class="header-inner">
          <div class="brand" @click="goLogin" title="返回登录页">
            <div class="logo">
              <img src="../assets/logo.png" alt="系统Logo" />
            </div>
            <div class="titles">
              <h1 class="title-cn">远程康复训练与评估服务网</h1>
              <p class="title-en">Remote Rehabilitation Training & Assessment Platform</p>
            </div>
          </div>

          <nav class="nav">
            <button class="nav-btn" type="button" @click="goStroke">关注中风</button>
            <button class="nav-btn" type="button" @click="goAbout">关于我们</button>
            <button class="nav-btn" type="button" @click="goRegister">会员注册</button>
            <button class="nav-btn" type="button" @click="goProducts">产品及服务</button>
            <button class="nav-btn nav-active" type="button" @click="goContact">联系我们</button>
          </nav>

          <div class="auth">
            <button class="auth-link" type="button" @click="goRegister">马上注册</button>
            <span class="auth-sep">|</span>
            <button class="auth-link" type="button" @click="goLogin">用户登录</button>
          </div>
        </div>
      </header>
    </div>

    <!-- 标题蓝条 -->
    <section class="section-title">联系我们</section>

    <main class="content">
      <!-- 联系信息 -->
      <section class="block">
        <div class="info-grid">
          <div class="k">电　话：</div>
          <div class="v">
            <span class="text">029–88346192</span>
            <span class="sep2">/</span>
            <span class="text">029–89023505</span>
          </div>

          <div class="k">邮　箱：</div>
          <div class="v">
            <a class="link" href="mailto:kmdylqx@163.com">kmdylqx@163.com</a>
          </div>

          <div class="k">网　址：</div>
          <div class="v">
            <a class="link" href="http://www.kmdrehab.com" target="_blank" rel="noopener noreferrer">
              http://www.kmdrehab.com
            </a>
          </div>

          <div class="k">地　址：</div>
          <div class="v">
            西安市高新区草堂科技产业基地秦岭四路西八号草堂基地标准厂房12号楼一层
          </div>
        </div>
      </section>

      <!-- 交通地图 -->
      <section class="block">
        <div class="sub-title">交通地图</div>

        <div class="map-wrap">
          <img class="map-img" src="../assets/contact/map.png" alt="交通地图" />
        </div>

        <div class="detail">
          <a class="detail-link" href="javascript:void(0)" @click="onLocationDetail">
            位置详情
          </a>
        </div>
      </section>
    </main>

    <!-- 版权 -->
    <footer class="footer">
      <div>版权所有：西安力邦康远德医疗科技有限公司</div>
      <div class="record">陕公网安备 61019002003584号</div>
      <div class="record">陕ICP备2025071636号-1</div>
      <div class="copyright">Copyright © 2025-2030</div>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();

/* 顶部导航：B方案 */
function goStroke() { router.push("/stroke"); }
function goAbout() { router.push("/about"); }
function goRegister() { router.push("/register"); }
function goProducts() { router.push("/products"); }
function goContact() { router.push("/contact"); }
function goLogin() { router.push("/login"); }

/* 位置详情：先做占位，后续你可以改成打开地图链接 */
function onLocationDetail() {
  // 你想更像旧站的话，也可以改成弹窗或跳转外部地图
  alert("位置详情：西安市高新区草堂科技产业基地秦岭四路西八号…");
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #eef6ff;
  color: #0b1b33;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
  "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 顶部栏（与你其它页一致） */
.float-bar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #dbe7f5;
}
.topbar { border-bottom: 1px solid #e7f0fb; }
.topbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 6px 16px;
  text-align: right;
  font-size: 13px;
}
.topbar-inner a {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}
.topbar-inner a:hover { text-decoration: underline; }
.sep { margin: 0 10px; color: #94a3b8; }

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 16px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 14px;
  align-items: center;
}
.brand {
  display: flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
  user-select: none;
}
.logo {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid #c7dbf3;
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo img { max-width: 40px; max-height: 40px; }
.title-cn { margin: 0; font-size: 20px; font-weight: 700; }
.title-en { margin-top: 4px; font-size: 12px; color: #334155; letter-spacing: 1.2px; }

.nav {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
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
.nav-btn:hover { filter: brightness(1.05); }
.nav-active { box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.25); }

.auth {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}
.auth-link {
  border: none;
  background: transparent;
  cursor: pointer;
  color: #e11d48;
  font-weight: 800;
  font-size: 13px;
}
.auth-link:hover { text-decoration: underline; }
.auth-sep { color: #94a3b8; }

/* 标题蓝条 */
.section-title {
  max-width: 1200px;
  margin: 14px auto 0;
  padding: 14px 16px;
  background: #8fd0ff;
  color: #fff;
  font-size: 26px;
  font-weight: 800;
  border-radius: 16px;
  border: 1px solid #c7dbf3;
}

/* 内容容器 */
.content {
  max-width: 1200px;
  margin: 16px auto 0;
  padding: 0 16px 18px;
}
.block {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #dbe7f5;
  border-radius: 16px;
  padding: 18px;
  margin-bottom: 16px;
}

/* 联系信息：左蓝标签 右内容 */
.info-grid {
  display: grid;
  grid-template-columns: 120px 1fr;
  row-gap: 18px;
  column-gap: 12px;
  align-items: baseline;
}
.k {
  color: #2563eb;
  font-weight: 900;
}
.v {
  color: #334155;
  line-height: 1.8;
}
.sep2 {
  margin: 0 10px;
  color: #94a3b8;
}
.link {
  color: #334155;
  text-decoration: none;
  font-weight: 700;
}
.link:hover {
  color: #2563eb;
  text-decoration: underline;
}

/* 交通地图 */
.sub-title {
  font-size: 20px;
  font-weight: 900;
  color: #2563eb;
  margin-bottom: 12px;
}
.map-wrap {
  background: #fff;
  border: 1px solid #dbe7f5;
  border-radius: 14px;
  padding: 10px;
  display: flex;
  justify-content: center;
}
.map-img {
  width: 100%;
  max-width: 880px;
  border-radius: 10px;
  object-fit: contain;
}

.detail {
  margin-top: 14px;
  text-align: center;
}
.detail-link {
  color: #e11d48;
  font-weight: 900;
  font-size: 18px;
  text-decoration: none;
}
.detail-link:hover {
  text-decoration: underline;
}

/* footer */
.footer {
  text-align: center;
  font-size: 13px;
  color: #334155;
  padding: 22px 0 30px;
}
.footer .record { margin-top: 4px; }
.footer .copyright { margin-top: 6px; }

@media (max-width: 980px) {
  .auth { display: none; }
  .info-grid { grid-template-columns: 92px 1fr; }
}
</style>