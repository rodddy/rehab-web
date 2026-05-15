<!-- src/views/DoctorReport.vue -->
<template>
  <div class="page">
    <!-- 页面标题（按你新系统医生端风格：淡蓝条 + 深色标题） -->
    <div class="page-title">
      生成报告
      <span class="sub">（选择一位病人并生成 PDF 报告）</span>
    </div>

    <!-- 工具条：搜索 -->
    <div class="toolbar">
      <div class="search">
        <input
            v-model="keyword"
            class="search-input"
            placeholder="填入您想搜索姓名或ID"
            @keyup.enter="onSearch"
        />
        <button class="btn btn-secondary" @click="onSearch">搜索</button>
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-card">
      <table class="table">
        <thead>
        <tr>
          <th class="w-id">成员ID</th>
          <th class="w-name">姓名</th>
          <th class="w-type">用户类型</th>
          <th class="w-birth">出生日期</th>
          <th class="w-reg">注册日期</th>
          <th class="w-avatar">头像照</th>
          <th class="w-op">操作</th>
        </tr>
        </thead>

        <tbody>
        <tr v-for="p in pagedPatients" :key="p.id">
          <td class="td-center td-strong">{{ p.id }}</td>

          <td class="td-center">
            <a class="link" href="javascript:void(0)" @click="selectPatient(p)">
              <span class="name-break">{{ p.name }}</span>
            </a>
          </td>

          <td class="td-center">{{ p.userType }}</td>
          <td class="td-center">{{ p.birth }}</td>

          <td class="td-center">
            <span class="reg-break">{{ p.registerAt }}</span>
          </td>

          <!-- ✅ 头像列：和你新系统其它页面统一 -->
          <td class="avatar-td">
            <div class="avatar-center">
              <div class="avatar-uploader" @click="onAvatarClick(p)">上传头像</div>
            </div>
          </td>

          <td class="td-center">
            <button class="btn btn-primary" @click="generatePdf(p)">生成PDF</button>
          </td>
        </tr>

        <tr v-if="pagedPatients.length === 0">
          <td class="empty" colspan="7">暂无数据</td>
        </tr>
        </tbody>
      </table>
    </div>

    <!-- 分页（先占位；接接口后替换 total/page/pageSize） -->
    <div class="pager">
      <div class="pager-left">
        <a class="pager-link" href="javascript:void(0)" @click="goPage(1)">首页</a>
        <a
            v-for="n in pageCount"
            :key="n"
            class="pager-link"
            :class="{ active: n === page }"
            href="javascript:void(0)"
            @click="goPage(n)"
        >
          {{ n }}
        </a>
        <a class="pager-link" href="javascript:void(0)" @click="goPage(pageCount)">尾页</a>
      </div>

      <div class="pager-right">
        {{ page }}/{{ pageCount }}页 共{{ filteredPatients.length }}条
      </div>
    </div>

    <!-- 返回 -->
    <div class="backline">
      <a class="back" href="javascript:void(0)" @click="goBack">&lt;&lt;返回上一步</a>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const keyword = ref("");
const page = ref(1);
const pageSize = ref(8);

/** TODO：后续用接口替换 */
const patients = ref([
  { id: "1587877608", name: "患者测试账号", userType: "病人(中级用户)", birth: "1966-08-11", registerAt: "2024-08-21" },
  { id: "1734149694", name: "陶柳", userType: "病人(中级用户)", birth: "1991-05-05", registerAt: "2024-12-14 12:14:54" },
  { id: "1721793117", name: "张艳妮", userType: "病人(中级用户)", birth: "1986-07-24", registerAt: "2024-07-24 11:51:57" },
  { id: "1735871962", name: "生产测试患者02", userType: "病人(中级用户)", birth: "1994-01-03", registerAt: "2025-01-03 10:39:22" },
  { id: "1728452821", name: "生产测试患者2号", userType: "病人(中级用户)", birth: "2024-10-09", registerAt: "2024-10-09 13:47:01" },
  { id: "1749740194", name: "测试患者3", userType: "病人(中级用户)", birth: "1989-07-11", registerAt: "2025-06-12 22:56:34" },
  { id: "1724295579", name: "杨光", userType: "病人(中级用户)", birth: "1987-01-10", registerAt: "2024-08-22 10:59:39" },
  { id: "1724046966", name: "郑婷", userType: "病人(中级用户)", birth: "2024-08-16", registerAt: "2024-08-19 13:56:06" },
]);

const filteredPatients = computed(() => {
  const k = keyword.value.trim();
  if (!k) return patients.value;
  return patients.value.filter((p) => p.id.includes(k) || p.name.includes(k));
});

const pageCount = computed(() => {
  const total = filteredPatients.value.length;
  return Math.max(1, Math.ceil(total / pageSize.value));
});

const pagedPatients = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return filteredPatients.value.slice(start, start + pageSize.value);
});

function onSearch() {
  page.value = 1;
}

function goPage(n) {
  const pc = pageCount.value;
  page.value = Math.min(pc, Math.max(1, n));
}

/** 老系统“点击姓名查看/选择” → 这里先占位 */
function selectPatient(p) {
  // 你要跳到“报告生成详情”也行：router.push(`/app/doctor/report/${p.id}`)
  console.log("select:", p);
}

/** 生成PDF：后续接后端接口 */
function generatePdf(p) {
  alert(`（占位）为 ${p.name}（${p.id}）生成 PDF 报告`);
}

/** 头像上传：后续接上传接口 */
function onAvatarClick(p) {
  alert(`（占位）上传 ${p.name} 头像`);
}

function goBack() {
  router.back();
}
</script>

<style scoped>
/* ===== 页面容器（新系统医生端风格：白底 + 轻边框） ===== */
.page {
  background: #fff;
  border: 1px solid #d7e6f2;
  border-radius: 10px;
  padding: 16px 16px 12px;
}

/* 标题条：淡蓝背景（和你现在页面一致的那类标题） */
.page-title {
  background: #eaf4ff;
  border: 1px solid #cfe6ff;
  color: #0b3c7a;
  font-weight: 900;
  font-size: 22px;
  padding: 12px 14px;
  border-radius: 10px;
}
.page-title .sub {
  font-weight: 700;
  font-size: 14px;
  color: #4b6b95;
  margin-left: 8px;
}

/* 工具条 */
.toolbar {
  display: flex;
  justify-content: flex-end;
  margin: 12px 0 10px;
}
.search {
  display: inline-flex;
  gap: 10px;
  align-items: center;
}
.search-input {
  width: 260px;
  height: 34px;
  border: 1px solid #cfd6de;
  border-radius: 8px;
  padding: 0 12px;
  outline: none;
  background: #fff;
}

/* 按钮（保持你新系统那种轻量按钮） */
.btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid transparent;
  font-weight: 800;
  cursor: pointer;
}
.btn-primary {
  background: #5b9bff;
  border-color: #5b9bff;
  color: #fff;
}
.btn-primary:hover {
  filter: brightness(0.96);
}
.btn-secondary {
  background: #f2f4f7;
  border-color: #cfd6de;
  color: #2c3e50;
}
.btn-secondary:hover {
  background: #e9edf2;
}

/* 表格卡片 */
.table-card {
  border: 1px solid #d7e6f2;
  border-radius: 10px;
  overflow: hidden;
}

/* 表格（沿用你现有 DoctorTrainData/PatientList 的风格：淡青表头 + 网格线） */
.table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.table th,
.table td {
  border: 1px solid #ffffff;
  padding: 12px 10px;
}
.table th {
  background: #ffffff;
  color: #5a6a73;
  font-weight: 900;
  text-align: center;
  font-size: 16px;
}
.table td {
  background: #fff;
  font-size: 16px;
}

.td-center {
  text-align: center;
  vertical-align: middle;
}
.td-strong {
  font-weight: 900;
}

/* 列宽比例：跟你 PatientList 类似 */
.w-id { width: 16%; }
.w-name { width: 10%; }
.w-type { width: 20%; }
.w-birth { width: 16%; }
.w-reg { width: 20%; }
.w-avatar { width: 10%; }
.w-op { width: 8%; }

/* 姓名折行 */
.name-break {
  display: inline-block;
  max-width: 100%;
  white-space: normal;
  word-break: break-all;
  line-height: 1.15;
}

/* 注册日期折行 */
.reg-break {
  white-space: normal;
  word-break: break-word;
  line-height: 1.15;
}

/* 链接（保持你系统里那种蓝色链接） */
.link {
  color: #0a35ff;
  font-weight: 900;
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
}

/* ✅ 头像列：统一（56×56 + 居中 + 虚线框） */
.avatar-td { text-align: center; vertical-align: middle; padding: 8px 0; }
.avatar-center { display: flex; justify-content: center; align-items: center; }
.avatar-uploader{
  width:56px;height:56px;border-radius:10px;
  border:1px dashed #9dbbe6;background:#f8fbff;
  display:flex;align-items:center;justify-content:center;
  font-size:12px;font-weight:800;color:#3b6fb6;
  cursor:pointer;box-sizing:border-box;
}

/* 空态 */
.empty {
  text-align: center;
  padding: 22px 0;
  font-weight: 800;
  color: #666;
}

/* 分页（右侧蓝字 + 当前页红色） */
.pager {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 18px;
  margin-top: 12px;
  font-size: 16px;
}
.pager-left {
  display: inline-flex;
  gap: 10px;
  align-items: center;
}
.pager-link {
  color: #0a35ff;
  text-decoration: none;
  font-weight: 900;
}
.pager-link.active {
  color: #ff0000;
}
.pager-right {
  color: #111;
  font-weight: 800;
}

/* 返回 */
.backline {
  margin-top: 10px;
  text-align: center;
}
.back {
  color: #0a35ff;
  font-weight: 900;
  text-decoration: none;
  font-size: 16px;
}
.back:hover { text-decoration: underline; }
</style>