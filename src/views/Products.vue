<template>
  <div class="page">
    <!-- 顶部：工具条 + 标题导航（与中风页/About页一致） -->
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
            <button class="nav-btn nav-active" type="button" @click="goProducts">产品及服务</button>
            <button class="nav-btn" type="button" @click="goContact">联系我们</button>
          </nav>

          <div class="auth">
            <button class="auth-link" type="button" @click="goRegister">马上注册</button>
            <span class="auth-sep">|</span>
            <button class="auth-link" type="button" @click="goLogin">用户登录</button>
          </div>
        </div>
      </header>
    </div>

    <!-- 标题条 -->
    <section class="section-title">产品及服务</section>

    <main class="content">
      <!-- 1) 上肢康复远程训练系统 -->
      <section class="block">
        <h2 class="h2 text-primary">上肢康复远程训练系统</h2>

        <div class="two-col">
          <div class="text">
            <p>
              通过使用<span class="text-primary">上肢康复远程训练系统</span>，
              中风患者可以在家中或社区卫生中心对功能受损的肢体、手指以及手腕进行康复训练，
              免去了频繁上医院做康复的不便以及请康复师上门的费用；
            </p>
            <p>
              加盟的国内著名康复中心的专家，通过智能软件和实时视频可以远程实时的对患者康复训练情况进行观察、评定，
              并及时提供指导和建议；
            </p>
            <p>
              训练数据和观测视频可以上传至<span class="text-primary">远程居家康复网</span>永久保存，
              以供康复效果分析，并实现患者和医生的互动交流。
            </p>
          </div>

          <div class="media">
            <img class="img" src="../assets/products/upper-limb-system.png" alt="上肢康复远程训练系统" />
          </div>
        </div>
      </section>

      <!-- 2) 生理参数远程监测系统 -->
      <section class="block">
        <h2 class="h2 text-primary">生理参数远程监测系统</h2>

        <div class="two-col">
          <div class="text">
            <p>
              采用<span class="text-primary">无线组网技术</span>，对人体重要生理参数进行实时监测，
              搭建<span class="text-primary">智能人体传感网</span>平台；
            </p>
            <p>
              生理参数通过3G或互联网传送至医院服务器，实现医生远程观测和诊断；
            </p>
            <p>
              对慢性心脏病和高血压患者可能出现的危机状况，提供及时预警。
            </p>
          </div>

          <div class="media">
            <img class="img" src="../assets/products/physio-monitoring.png" alt="生理参数远程监测系统" />
          </div>
        </div>
      </section>

      <!-- 下载区（按旧站底部那条） -->
      <section class="download">
        <a class="download-link" href="javascript:void(0)">
          ⬇ 远程康复训练与评估系统软件 - 客户端 5.3
        </a>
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

function goStroke() { router.push("/stroke"); }
function goAbout() { router.push("/about"); }
function goRegister() { router.push("/register"); }
function goProducts() { router.push("/products"); }
function goContact() { router.push("/contact"); }
function goLogin() { router.push("/login"); }
</script>

<style scoped>
/* 全局背景 */
.page {
  min-height: 100vh;
  background: #eef6ff;
  color: #0b1b33;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
  "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 顶部栏（与其它页一致） */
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

/* 内容 */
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

.h2 {
  margin: 0 0 12px;
  font-size: 20px;
  font-weight: 900;
}

/* 蓝色重点字 */
.text-primary {
  color: #2563eb;
  font-weight: 800;
}

/* 左文右图 */
.two-col {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 18px;
  align-items: start;
}
.text p {
  margin: 0 0 12px;
  line-height: 1.9;
  text-indent: 2em; /* 中文首行缩进 */
}
.media {
  display: flex;
  justify-content: center;
}
.img {
  width: 100%;
  max-width: 520px;
  border-radius: 14px;
  border: 1px solid #dbe7f5;
  background: #fff;
  object-fit: contain;
  padding: 10px;
}

/* 下载 */
.download {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #dbe7f5;
  border-radius: 16px;
  padding: 14px 18px;
}
.download-link {
  color: #e11d48;
  text-decoration: none;
  font-weight: 900;
  font-size: 16px;
}
.download-link:hover { text-decoration: underline; }

/* footer */
.footer {
  text-align: center;
  font-size: 13px;
  color: #334155;
  padding: 22px 0 30px;
}
.footer .record { margin-top: 4px; }
.footer .copyright { margin-top: 6px; }

/* 响应式 */
@media (max-width: 980px) {
  .auth { display: none; }
  .two-col { grid-template-columns: 1fr; }
}
</style>