<template>
  <div class="app">
    <!-- 固定侧边栏 -->
    <aside class="sidebar">
      <!-- 顶部标题框 -->
      <div class="brand" @click="go('/app/doctor/profile')">
        <img class="brand-logo" src="../assets/logo.png" alt="logo" />
        <div class="brand-title">康复训练管理系统</div>
        <div class="brand-sub">医生端</div>
      </div>

      <!-- 菜单 -->
      <nav class="menu">
        <!-- 医生信息 -->
        <button
            class="menu-item"
            :class="{ active: isActive('/app/doctor/profile') }"
            @click="go('/app/doctor/profile')"
        >
          医生信息
        </button>

        <!-- 病人管理：二级（全部病人 / 创建病人） -->
        <div class="menu-block">
          <button
              class="menu-item menu-item--has-sub"
              :class="{ active: isPatientActive }"
              @click="onPatientClick"
          >
            <span>病人管理</span>
            <span class="caret" :class="{ open: openPatient }">▾</span>
          </button>

          <div class="submenu" v-show="openPatient">
            <button
                class="sub-item"
                :class="{ active: isActive('/app/doctor/patient/all') }"
                @click="go('/app/doctor/patient/all')"
            >
              全部病人
            </button>

            <button
                class="sub-item"
                :class="{ active: isActive('/app/doctor/patient/create') }"
                @click="go('/app/doctor/patient/create')"
            >
              创建病人
            </button>
          </div>
        </div>

        <!-- 康复处方：二级（处方查看 / 患者处方处理） -->
        <div class="menu-block">
          <button
              class="menu-item menu-item--has-sub"
              :class="{ active: isPrescriptionActive }"
              @click="onPrescriptionClick"
          >
            <span>康复处方</span>
            <span class="caret" :class="{ open: openPrescription }">▾</span>
          </button>

          <div class="submenu" v-show="openPrescription">
            <button
                class="sub-item"
                :class="{ active: isActive('/app/doctor/prescription/list') }"
                @click="go('/app/doctor/prescription/list')"
            >
              处方查看
            </button>

            <button
                class="sub-item"
                :class="{ active: isActive('/app/doctor/prescription/handle') }"
                @click="go('/app/doctor/prescription/handle')"
            >
              患者处方处理
            </button>
          </div>
        </div>

        <!-- 视频指导 -->
        <button
            class="menu-item"
            :class="{ active: isActive('/app/doctor/video') }"
            @click="go('/app/doctor/video')"
        >
          视频指导
        </button>

        <!-- 康复数据：二级（训练/评估） -->
        <div class="menu-block">
          <button
              class="menu-item menu-item--has-sub"
              :class="{ active: isDataActive }"
              @click="onDataClick"
          >
            <span>康复数据</span>
            <span class="caret" :class="{ open: openData }">▾</span>
          </button>

          <div class="submenu" v-show="openData">
            <button
                class="sub-item"
                :class="{ active: isActive('/app/doctor/data/train') }"
                @click="go('/app/doctor/data/train')"
            >
              训练数据
            </button>

            <button
                class="sub-item"
                :class="{ active: isActive('/app/doctor/data/eval') }"
                @click="go('/app/doctor/data/eval')"
            >
              评估数据
            </button>
          </div>
        </div>

        <button
            class="menu-item"
            :class="{ active: isActive('/app/doctor/report') }"
            @click="go('/app/doctor/report')"
        >
          生成报告
        </button>

        <button
            class="menu-item"
            :class="{ active: isActive('/app/doctor/feedback') }"
            @click="go('/app/doctor/feedback')"
        >
          信息反馈
        </button>
      </nav>

      <!-- 底部 -->
      <div class="sidebar-footer">
        <div class="user">
          <div class="user-name">{{ user.name }}</div>
          <div class="user-id">ID：{{ user.id }}</div>
        </div>

        <button class="logout" @click="logout">退出系统</button>
      </div>
    </aside>

    <!-- 右侧内容 -->
    <div class="main">
      <header class="topbar">
        您好，<b>{{ user.name }}</b>（{{ user.id }}）
      </header>

      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();

/** 先写死，后面接接口替换（医生端） */
const user = computed(() => ({
  name: "生产测试医生",
  id: "1724047356",
}));

function go(path) {
  router.push(path);
}

function isActive(path) {
  return route.path === path;
}

/* ===== 二级菜单：病人管理 ===== */
const openPatient = ref(true);
const isPatientActive = computed(() => route.path.startsWith("/app/doctor/patient/"));

function onPatientClick() {
  if (!isPatientActive.value) {
    router.push("/app/doctor/patient/all");
    openPatient.value = true;
    return;
  }
  openPatient.value = !openPatient.value;
}

/* ===== 二级菜单：康复处方 ===== */
const openPrescription = ref(true);
const isPrescriptionActive = computed(() => route.path.startsWith("/app/doctor/prescription/"));

function onPrescriptionClick() {
  if (!isPrescriptionActive.value) {
    router.push("/app/doctor/prescription/list");
    openPrescription.value = true;
    return;
  }
  openPrescription.value = !openPrescription.value;
}

/* ===== 二级菜单：康复数据 ===== */
const openData = ref(true);
const isDataActive = computed(() => route.path.startsWith("/app/doctor/data/"));

function onDataClick() {
  if (!isDataActive.value) {
    router.push("/app/doctor/data/train");
    openData.value = true;
    return;
  }
  openData.value = !openData.value;
}

/** 路由进入对应模块自动展开 */
watch(
    () => route.path,
    (p) => {
      if (p.startsWith("/app/doctor/patient/")) openPatient.value = true;
      if (p.startsWith("/app/doctor/prescription/")) openPrescription.value = true;
      if (p.startsWith("/app/doctor/data/")) openData.value = true;
    },
    { immediate: true }
);

function logout() {
  router.push("/login");
}
</script>

<style scoped>
/* ✅ 整体淡灰背景 */
.app {
  min-height: 100vh;
  background: #f2f3f5;
}

/* ✅ 固定侧边栏 */
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: 250px;
  height: 100vh;
  display: flex;
  flex-direction: column;

  background: #2f3e4e;
  color: #e6edf3;
}

/* ✅ 顶部标题框：更大 + 居中 */
.brand {
  height: 140px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;

  background: #334556;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
}

.brand-logo {
  width: 56px;
  height: 56px;
  padding: 8px;
  background: #ffffff;
  border-radius: 12px;
  object-fit: contain;
}

.brand-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #ffffff;
  text-align: center;
}

.brand-sub {
  font-size: 12px;
  font-weight: 700;
  opacity: 0.9;
  letter-spacing: 2px;
}

/* 菜单区 */
.menu {
  flex: 1;
  padding: 10px 0;
  overflow-y: auto;
}

/* ✅ 一级菜单：框更大 */
.menu-item {
  width: 100%;
  height: 56px;
  padding: 0 22px;

  border: none;
  background: transparent;
  color: #e6edf3;
  text-align: left;

  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.menu-item.active {
  background: #409eff;
  color: #ffffff;
}

/* 带箭头 */
.menu-item--has-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 箭头 */
.caret {
  font-weight: 900;
  opacity: 0.85;
  transform: rotate(-90deg);
  transition: transform 0.15s ease;
}

.caret.open {
  transform: rotate(0deg);
}

/* 二级菜单 */
.submenu {
  padding: 6px 0 10px;
}

.sub-item {
  width: 100%;
  height: 46px;
  padding: 0 22px 0 40px;

  border: none;
  background: transparent;
  color: rgba(230, 237, 243, 0.92);

  text-align: left;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.sub-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.sub-item.active {
  background: rgba(64, 158, 255, 0.22);
  color: #ffffff;
  box-shadow: inset 3px 0 0 rgba(64, 158, 255, 0.9);
}

/* 底部 */
.sidebar-footer {
  padding: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.user {
  margin-bottom: 12px;
  text-align: center;
}

.user-name {
  font-size: 14px;
  font-weight: 700;
}

.user-id {
  margin-top: 4px;
  font-size: 12px;
  opacity: 0.85;
}

.logout {
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 6px;
  background: #e11d48;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

/* 右侧内容区：给 sidebar 留空间 */
.main {
  margin-left: 250px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.topbar {
  height: 56px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: flex-end;

  background: #e1e4e8;
  border-bottom: 1px solid #e1e4e8;
  font-weight: 600;
}

.content {
  flex: 1;
  padding: 20px;
  background: #f2f3f5;
  overflow: auto;
}
</style>