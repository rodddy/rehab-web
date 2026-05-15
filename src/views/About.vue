<template>
  <div class="page">
    <!-- 顶部：工具条 + 标题导航 -->
    <div class="float-bar">
      <header class="header">
        <div class="header-inner">
          <!-- 左：品牌 -->
          <div class="brand" @click="goLogin" title="返回登录页">
            <div class="logo">
              <img src="../assets/logo.png" alt="系统Logo" />
            </div>
            <div class="titles">
              <h1 class="title-cn">远程康复训练与评估服务网</h1>
              <p class="title-en">Remote Rehabilitation Training & Assessment Platform</p>
            </div>
          </div>

          <!-- 中：五个导航 -->
          <nav class="nav">
            <button class="nav-btn" type="button" @click="goStroke">关注中风</button>
            <button class="nav-btn nav-active" type="button" @click="goAbout">关于我们</button>
            <button class="nav-btn" type="button" @click="goRegister">会员注册</button>
            <button class="nav-btn" type="button" @click="goProducts">产品及服务</button>
            <button class="nav-btn" type="button" @click="goContact">联系我们</button>
          </nav>

          <!-- 右：注册/登录（同一行） -->
          <div class="auth">
            <button class="auth-link" type="button" @click="goRegister">马上注册</button>
            <span class="auth-sep">|</span>
            <button class="auth-link" type="button" @click="goLogin">用户登录</button>
          </div>
        </div>
      </header>
    </div>

    <!-- 页面标题条 -->
    <section class="section-title">关于我们</section>

    <!-- 内容 -->
    <main class="content">
      <!-- 平台介绍：蓝色重点字对齐旧站 -->
      <section class="block">
        <p>
          <span class="text-primary">远程居家康复网</span>成立于2010年，是我国最大的专业脑卒中康复训练服务网站。
          <span class="text-primary">远程居家康复网</span>提供独到的能和康复医师双向互动的远程康复训练和评估服务，
          从而使广大脑卒中患者可以便利地在家庭或社区实现受损肢体的康复。
        </p>

        <p>
          <span class="text-primary">远程居家康复网</span>以
          <span class="text-primary">中科院苏州生物医学工程技术研究所</span>作为强大的技术支持，
          通过对互联网、物联网、电子芯片以及智能传感技术的有机整合，
          为我国日益增多的脑卒中患者提供了一个个性化的、随时化的、有效的、现代康复服务。
        </p>

        <p class="callout">
          如果您或您的亲人是中风患者，为了早日恢复功能，实现生活自理，请加入
          <span class="text-strong">远程居家康复网</span>这个大家庭！
        </p>
      </section>

      <!-- 产品介绍：左文右图 -->
      <section class="block">
        <h2 class="h2">
          <span class="text-primary">远程康复训练与评估系统</span>
        </h2>

        <div class="product">
          <div class="product-text">
            <p>
              通过使用<span class="text-primary">远程康复训练与评估系统</span>，
              中风患者可以在家中或社区卫生中心对功能受损的肢体、手指以及手腕进行康复训练，
              免去了频繁上医院做康复的不便以及请康复师上门的费用。系统组成如下：
            </p>

            <div class="spec">
              <div class="spec-row">
                <div class="spec-label">远程康复训练与评估系统</div>
                <div class="spec-value">型号：KMD-T001</div>
              </div>

              <div class="spec-row">
                <div class="spec-label">硬件组成</div>
                <div class="spec-value">康复训练体感仪、康复训练手套、康复训练与评估移动工作站</div>
              </div>

              <div class="spec-row">
                <div class="spec-label">软件</div>
                <div class="spec-value">
                  远程康复训练与评估系统软件，发布版本号：5.3，完整版本号：5.3.14，本软件包括两个组件：
                </div>
              </div>

              <div class="spec-row">
                <div class="spec-label">软件组件1</div>
                <div class="spec-value">
                  远程康复训练与评估系统软件-客户端，发布版本号：5.3，完整版本号：5.3.14
                </div>
              </div>

              <div class="spec-row">
                <div class="spec-label">软件组件2</div>
                <div class="spec-value">
                  远程康复训练与评估系统软件-网页端，发布版本号：5.3，完整版本号：5.3.14
                </div>
              </div>
            </div>
          </div>

          <div class="product-images">
            <!-- 你只需要把图片放到 src/assets/about/ 并命名成下面三张 -->
            <figure class="img-card">
              <img src="../assets/about/sensor.png" alt="康复训练体感仪" />
              <figcaption>康复训练体感仪</figcaption>
            </figure>

            <figure class="img-card">
              <img src="../assets/about/glove.png" alt="康复训练手套" />
              <figcaption>康复训练手套</figcaption>
            </figure>

            <!-- 方案A：工作站仍占两列，但高度更小且不裁切 -->
            <figure class="img-card wide">
              <img src="../assets/about/workstation.png" alt="康复训练与评估移动工作站" />
              <figcaption>康复训练与评估移动工作站</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- 下载区（先占位，后续你再接 PHP 下载地址） -->
      <section class="download">
        <a class="download-link" href="javascript:void(0)">
          ⬇ 远程康复训练与评估系统软件 - 客户端 5.3
        </a>
      </section>
    </main>

    <!-- 版权信息 -->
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
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #eef6ff;
  color: #0b1b33;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
  "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 顶部栏（与你中风页一致） */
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

/* 右侧登录注册 */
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

/* 首行缩进：你要的“开头空两格” */
.block p {
  margin: 0 0 12px;
  line-height: 1.9;
  text-indent: 2em;
}

.h2 {
  margin: 0 0 12px;
  font-size: 20px;
  font-weight: 900;
}

/* 蓝色重点字（对齐旧站“蓝色强调”） */
.text-primary { color: #2563eb; font-weight: 800; }
.text-strong { color: #0b5bd3; font-weight: 900; }

/* 引导句 */
.callout { color: #0b5bd3; font-weight: 700; }

/* 产品布局：左文右图 */
.product {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 18px;
  align-items: start;
}
.product-text p {
  margin: 0 0 12px;
  line-height: 1.9;
  text-indent: 2em;
}

/* 规格说明 */
.spec {
  margin-top: 10px;
  border-top: 1px dashed #dbe7f5;
  padding-top: 10px;
}
.spec-row {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 12px;
  padding: 8px 0;
}
.spec-label { font-weight: 900; color: #0b1b33; }
.spec-value { color: #334155; line-height: 1.7; }

/* 图片卡片 */
.product-images {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.img-card {
  background: #fff;
  border: 1px solid #dbe7f5;
  border-radius: 14px;
  padding: 10px;
  text-align: center;
}
.img-card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 10px;
}
.img-card figcaption {
  margin-top: 8px;
  font-weight: 900;
  color: #0b1b33;
}

/* 方案A：工作站依旧跨两列，但不“框太大” */
.img-card.wide {
  grid-column: span 2;
}
.img-card.wide img {
  height: 200px;       /* 从之前 280px 降下来 */
  object-fit: contain; /* 不裁切、不过度拉伸 */
}

/* 下载区 */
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
  .product { grid-template-columns: 1fr; }
  .product-images { grid-template-columns: 1fr; }
  .img-card.wide { grid-column: auto; }
  .img-card.wide img { height: 200px; }
}
</style>