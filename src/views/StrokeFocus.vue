<template>
  <div class="page">
    <!-- 顶部：工具条 + 标题导航（五个导航 + 登录/注册同一行） -->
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
            <button class="nav-btn nav-active" type="button" @click="goStroke">关注中风</button>
            <button class="nav-btn" type="button" @click="goAbout">关于我们</button>
            <button class="nav-btn" type="button" @click="goRegister">会员注册</button>
            <button class="nav-btn" type="button" @click="goProducts">产品及服务</button>
            <button class="nav-btn" type="button" @click="goContact">联系我们</button>
          </nav>

          <!-- 右：登录/注册（你要求放在这一行） -->
          <div class="auth">
            <button class="auth-link" type="button" @click="goRegister">马上注册</button>
            <span class="auth-sep">|</span>
            <button class="auth-link" type="button" @click="goLogin">用户登录</button>
          </div>
        </div>
      </header>
    </div>

    <!-- 搜索 + 热门标签 -->
    <section class="tools">
      <div class="tools-inner">
        <div class="search">
          <input v-model.trim="keyword" placeholder="搜索文章…" />
          <button class="btn" type="button" @click="onSearch">搜索</button>
        </div>

        <div class="tags">
          <div class="tags-label">热门标签：</div>
          <div class="tags-list">
            <button
                v-for="t in hotTags"
                :key="t"
                class="tag"
                type="button"
                :class="{ active: selectedTag === t }"
                @click="selectTag(t)"
            >
              {{ t }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 主体 -->
    <section class="content">
      <div class="content-inner">
        <!-- 左：栏目导航（不再重复叙述） -->
        <aside class="sidebar">
          <div class="side-card">
            <div class="side-title">栏目导航</div>
            <div class="side-links">
              <button
                  v-for="tab in tabs"
                  :key="tab.key"
                  class="side-link"
                  type="button"
                  :class="{ active: activeTab === tab.key }"
                  @click="activeTab = tab.key"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <div class="side-card">
            <div class="side-title">推荐阅读</div>
            <ul class="mini-list">
              <li v-for="it in featured" :key="it.title">
                <a href="javascript:void(0)">{{ it.title }}</a>
                <span class="date">{{ it.date }}</span>
              </li>
            </ul>
          </div>
        </aside>

        <!-- 右：主内容（标题+叙述+图片） -->
        <main class="main">
          <div class="hero-card">
            <div class="hero-head">
              <div class="hero-title">{{ currentArticle.title }}</div>
              <div class="hero-subtitle">{{ currentArticle.subtitle }}</div>
            </div>

            <div class="hero-body">
              <div class="hero-text">
                <p v-for="(p, idx) in currentArticle.paragraphs" :key="idx">
                  {{ p }}
                </p>
              </div>

              <div class="hero-media">
                <img class="hero-img" :src="currentArticle.image" alt="hero" />
              </div>
            </div>
          </div>

          <!-- 栏目列表区 -->
          <div class="grid">
            <section v-for="block in blocks" :key="block.key" class="grid-card">
              <div class="grid-head">
                <div class="grid-title">{{ block.title }}</div>
                <a class="more" href="javascript:void(0)">更多&gt;&gt;</a>
              </div>

              <ul class="list">
                <li v-for="row in block.items" :key="row.title">
                  <a href="javascript:void(0)">{{ row.title }}</a>
                  <span class="date">{{ row.date }}</span>
                </li>
              </ul>
            </section>
          </div>

          <!-- 友情链接：按你给的 URL -->
          <div class="links">
            <div class="links-title">友情链接</div>
            <div class="links-list">
              <a href="https://fyy.sdfyy.cn/" target="_blank" rel="noopener noreferrer">
                苏州大学附属第一医院
              </a>
              <a href="http://www.sibet.ac.cn/" target="_blank" rel="noopener noreferrer">
                中国科学院苏州生物医学工程技术研究所
              </a>
              <a
                  href="http://www.jcyipong.com/onlineCoursesList.action?infoType=LECTURES"
                  target="_blank"
                  rel="noopener noreferrer"
              >
                慢病康复训练视频指导
              </a>
            </div>
          </div>
        </main>
      </div>
    </section>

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
import { computed, ref } from "vue";
import { useRouter } from "vue-router";

/**
 * 你把图片放到：
 *   src/assets/stroke/
 * 并命名为：
 *   stroke-hero-intro.png
 *   stroke-hero-rehab.png
 *   stroke-hero-home.png
 */
import heroIntro from "../assets/stroke/stroke-hero-intro.png";
import heroRehab from "../assets/stroke/stroke-hero-rehab.png";
import heroHome from "../assets/stroke/stroke-hero-home.png";

const router = useRouter();

/* 顶部导航跳转（B方案） */
function goStroke() {
  router.push("/stroke");
}
function goLogin() {
  router.push("/login");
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

/* 搜索/标签 */
const keyword = ref("");
const selectedTag = ref("");
const hotTags = ref([
  "脑卒中常识",
  "脑卒中病理病因",
  "脑卒中康复训练",
  "脑卒中康复评定",
  "居家远程上肢康复训练系统",
  "自动康复评定系统",
]);

function onSearch() {
  // TODO: 接 PHP 搜索接口
  alert(`搜索：${keyword.value || "(空)"}`);
}
function selectTag(t) {
  selectedTag.value = t;
  keyword.value = t;
  onSearch();
}

/* 栏目导航 */
const tabs = [
  { key: "intro", label: "脑卒中" },
  { key: "rehab_assess", label: "脑卒中后功能评定和康复" },
  { key: "home_upper", label: "居家远程上肢康复训练系统" },
];
const activeTab = ref("intro");

const articles = {
  intro: {
    title: "脑卒中",
    subtitle: "疾病认知与基础科普",
    image: heroIntro,
    paragraphs: [
      "脑卒中（即脑中风，即脑血管意外疾病），是指由于各种原因导致的脑血管功能障碍，引起相关症状，如脑组织缺血缺氧、脑血栓形成等脑血管疾病。常见脑中风大致可分为：缺血性脑中风和出血性脑中风。出血性脑中风包括：脑出血（脑溢血）、蛛网膜下腔出血。缺血性脑中风（即脑梗塞）包括脑血栓、闹栓塞脑梗塞、腔隙性脑梗塞和短暂性脑缺血发作。通常表现是猝然昏倒、不省人事，常见口眼歪斜、语言不利、半生不遂、肢体麻木等症状。易发脑中风的多为中老年人，脑中风五年内的平均复发率为30%，而且复发一次病情加重一次。",
    ],
  },
  rehab_assess: {
    title: "脑卒中后功能评定和康复",
    subtitle: "评定是康复处方的基础",
    image: heroRehab,
    paragraphs: [
      "脑卒中康复治疗的目的在于改善功能，功能评定可以帮助医师和治疗师了解患者功能损害情况，作为制定康复目标、 选择康复方法及评价康复效果的手段。因此，康复功能评定是康复工作的前提，在康复工作中占有十分重要的地位。脑卒中后康复 的目标是提高肢体的控制能力，恢复步行能力，增强肢体协调性和精细运动，提高和恢复日常生活活动能力，适应应用辅助器具， 以补偿患肢的功能，重视心理、社会及家庭环境改造，使患者重新返回社会。",
    ],
  },
  home_upper: {
    title: "居家远程上肢康复训练系统",
    subtitle: "居家训练 + 远程指导 + 数据留痕",
    image: heroHome,
    paragraphs: [
      "通过使用上肢康复远程训练系统，中风患者可以在家中或社区卫生中心对功能受损的上肢，手指以及手腕进行康复训练， 免去了频繁上医院做康复的不便以及请康复师上门的费用； 加盟的国内著名康复中心的专家，通过智能软件和 实时视频可以远程实时的对患者康复训练情况进行观测、评定，并及时提供指导和建议； 训练数据和观测视频可以上传至远程居家康复网（www.hy-care.com）永久保存。以供康复效果分析，并实现患者和医生的互动交流",
    ],
  },
};

const currentArticle = computed(() => articles[activeTab.value]);

/* 推荐阅读（mock，后续可接接口） */
const featured = ref([
  { title: "专家指导：脑卒中失语患者的康复要点", date: "2024-07-10" },
  { title: "如何延长脑卒中患者的寿命？", date: "2024-07-08" },
  { title: "脑血栓的诊断标准和方法", date: "2024-06-27" },
]);

/* 栏目块（mock） */
const blocks = ref([
  {
    key: "b1",
    title: "脑卒中常识",
    items: [
      { title: "专家指导：脑卒中失语患者的康复要点", date: "2024-07-10" },
      { title: "如何延长脑卒中患者的寿命？", date: "2024-07-08" },
      { title: "世界卒中日：脑卒中如何预防", date: "2024-07-01" },
      { title: "脑血栓的诊断标准和方法", date: "2024-06-27" },
    ],
  },
  {
    key: "b2",
    title: "脑卒中病理病因",
    items: [
      { title: "脑血栓发病原因、临床表现等", date: "2024-07-10" },
      { title: "偏瘫一侧肢体肿胀是什么原因", date: "2024-07-08" },
      { title: "遗传是脑卒中发病的最深层因素？", date: "2024-07-01" },
      { title: "脑卒中的病因、诱因及复发", date: "2024-06-26" },
    ],
  },
  {
    key: "b3",
    title: "脑卒中康复训练",
    items: [
      { title: "中风患者怎样进行用脑训练？", date: "2024-07-10" },
      { title: "中风上下肢功能障碍的训练要点", date: "2024-07-08" },
      { title: "脑卒中康复训练的时间选择", date: "2024-07-01" },
    ],
  },
  {
    key: "b4",
    title: "脑卒中康复评定",
    items: [
      { title: "康复评定应当做出的判断", date: "2024-06-27" },
      { title: "康复评定的概念", date: "2024-06-26" },
    ],
  },
  {
    key: "b5",
    title: "居家远程上肢康复训练系统",
    items: [
      { title: "居家训练与远程指导的优势", date: "2024-07-10" },
      { title: "如何提升训练依从性", date: "2024-07-08" },
    ],
  },
  {
    key: "b6",
    title: "自动康复评定系统",
    items: [
      { title: "自动评定的流程与结果解读", date: "2024-07-10" },
      { title: "训练—评定—反馈闭环如何建立", date: "2024-07-08" },
    ],
  },
]);
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #eef6ff;
  color: #0b1b33;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
  "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 顶部栏 */
.float-bar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #dbe7f5;
}
.topbar {
  border-bottom: 1px solid #e7f0fb;
}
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
.topbar-inner a:hover {
  text-decoration: underline;
}
.sep {
  margin: 0 10px;
  color: #94a3b8;
}

/* Header */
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
.logo img {
  max-width: 40px;
  max-height: 40px;
}
.title-cn {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}
.title-en {
  margin-top: 4px;
  font-size: 12px;
  color: #334155;
  letter-spacing: 1.2px;
}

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
.nav-btn:hover {
  filter: brightness(1.05);
}
.nav-active {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.25);
}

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
.auth-link:hover {
  text-decoration: underline;
}
.auth-sep {
  color: #94a3b8;
}

/* 搜索/标签 */
.tools {
  background: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid #dbe7f5;
}
.tools-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 16px;
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 16px;
  align-items: center;
}
.search {
  display: flex;
  gap: 10px;
}
.search input {
  flex: 1;
  height: 40px;
  border-radius: 12px;
  border: 1px solid #c7dbf3;
  padding: 0 12px;
  box-sizing: border-box;
}
.btn {
  height: 40px;
  padding: 0 16px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}
.tags {
  display: flex;
  gap: 10px;
  align-items: center;
}
.tags-label {
  color: #475569;
  white-space: nowrap;
}
.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.tag {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid #c7dbf3;
  background: #fff;
  cursor: pointer;
  font-size: 13px;
}
.tag.active,
.tag:hover {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

/* 主体布局 */
.content-inner {
  max-width: 1200px;
  margin: 18px auto 0;
  padding: 0 16px;
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 16px;
}

/* 侧栏 */
.side-card {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #dbe7f5;
  border-radius: 16px;
  padding: 14px;
  margin-bottom: 14px;
}
.side-title {
  font-weight: 900;
  margin-bottom: 10px;
}
.side-links {
  display: grid;
  gap: 10px;
}
.side-link {
  text-align: left;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #c7dbf3;
  background: #fff;
  cursor: pointer;
}
.side-link.active,
.side-link:hover {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

/* 推荐阅读 */
.mini-list {
  margin: 0;
  padding-left: 16px;
}
.mini-list li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  padding: 6px 0;
}
.mini-list a {
  color: #0b1b33;
  text-decoration: none;
}
.date {
  color: #64748b;
  white-space: nowrap;
}

/* 主内容 */
.hero-card {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #dbe7f5;
  border-radius: 18px;
  padding: 18px;
}
.hero-head {
  border-left: 6px solid #2563eb;
  padding-left: 12px;
  margin-bottom: 14px;
}
.hero-title {
  font-size: 22px;
  font-weight: 900;
}
.hero-subtitle {
  margin-top: 6px;
  color: #475569;
  font-size: 13px;
}
.hero-body {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 16px;
  align-items: start;
}
.hero-text p {
  margin: 0 0 10px;
  line-height: 1.8;
}
.hero-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid #dbe7f5;
}

/* 栏目网格 */
.grid {
  margin-top: 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.grid-card {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #dbe7f5;
  border-radius: 16px;
  padding: 14px;
}
.grid-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
}
.grid-title {
  font-weight: 900;
}
.more {
  color: #64748b;
  text-decoration: none;
}
.list {
  margin: 0;
  padding-left: 16px;
}
.list li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  padding: 6px 0;
}
.list a {
  color: #0b1b33;
  text-decoration: none;
}
.list a:hover {
  text-decoration: underline;
}

/* 友情链接 */
.links {
  margin-top: 16px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #dbe7f5;
  border-radius: 16px;
  padding: 14px;
}
.links-title {
  font-weight: 900;
  margin-bottom: 10px;
}
.links-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.links-list a {
  color: #2563eb;
  text-decoration: none;
}
.links-list a:hover {
  text-decoration: underline;
}

/* footer */
.footer {
  text-align: center;
  font-size: 13px;
  color: #334155;
  padding: 22px 0 30px;
}
.footer .record {
  margin-top: 4px;
}
.footer .copyright {
  margin-top: 6px;
}

/* 响应式 */
@media (max-width: 980px) {
  .auth {
    display: none;
  }
  .tools-inner {
    grid-template-columns: 1fr;
  }
  .content-inner {
    grid-template-columns: 1fr;
  }
  .hero-body {
    grid-template-columns: 1fr;
  }
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>