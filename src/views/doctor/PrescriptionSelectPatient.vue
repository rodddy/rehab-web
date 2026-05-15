<template>
  <div class="page">
    <section class="card">
      <!-- 标题区：和 PatientList 完全一致 -->
      <div class="card-title">
        <div class="title-left">
          选择您的病人并为该病人添加康复运动处方
        </div>

        <div class="title-right">
          <input
              class="input"
              v-model="keyword"
              placeholder="请输入姓名或ID"
              @keyup.enter="onSearch"
          />
          <button class="btn btn-primary" @click="onSearch">搜索</button>
        </div>
      </div>

      <!-- 表格区 -->
      <div class="card-body">
        <div class="table-wrap">
          <table class="table">
            <thead>
            <tr>
              <!-- ⚠️ 列宽比例：完全等同 PatientList.vue -->
              <th style="width:160px;">成员ID</th>
              <th style="width:120px;">姓名</th>
              <th>用户类型</th>
              <th style="width:140px;">出生日期</th>
              <th style="width:180px;">注册日期</th>
              <th style="width:120px;">头像照</th>
            </tr>
            </thead>

            <tbody>
            <tr v-for="row in pagedRows" :key="row.id">
              <td class="mono">{{ row.id }}</td>

              <td>
                <a class="link" href="javascript:;" @click="goAdd(row)">
                  {{ row.name }}
                </a>
              </td>

              <td>{{ row.userType }}</td>
              <td>{{ row.birthday }}</td>
              <td>{{ row.registerTime }}</td>

              <td>
                <div class="avatar-cell">
                  <img
                      v-if="row.avatarUrl"
                      class="avatar"
                      :src="row.avatarUrl"
                      alt="avatar"
                  />
                  <div v-else class="avatar-placeholder">上传头像</div>
                </div>
              </td>
            </tr>

            <tr v-if="pagedRows.length === 0">
              <td colspan="7" class="empty">暂无数据</td>
            </tr>
            </tbody>
          </table>
        </div>

        <!-- 分页：和 PatientList 一致 -->
        <div class="pager">
          <div class="pager-left">
            <button class="pager-btn" :disabled="page===1" @click="page=1">首页</button>
            <button class="pager-btn" :disabled="page===1" @click="page--">上一页</button>
          </div>

          <div class="pager-mid">
            <button
                v-for="p in pageButtons"
                :key="p"
                class="pager-num"
                :class="{ active: p===page }"
                @click="page=p"
            >
              {{ p }}
            </button>
          </div>

          <div class="pager-right">
            <button class="pager-btn" :disabled="page===pageCount" @click="page++">下一页</button>
            <button class="pager-btn" :disabled="page===pageCount" @click="page=pageCount">尾页</button>
            <span class="pager-info">
              {{ page }}/{{ pageCount }}页 共{{ filteredRows.length }}条
            </span>
          </div>
        </div>

        <div class="back">
          <a class="link" href="javascript:;" @click="goBack">
            &lt;&lt; 返回上一步
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const keyword = ref("");
const page = ref(1);
const pageSize = ref(8);

/* 假数据占位（字段名与你 PatientList 一致） */
const rows = ref([
  { id:"1587877608", name:"患者测试账号", userType:"病人(中级用户)", birthday:"1966-08-11", registerTime:"2024-08-21", avatarUrl:"" },
  { id:"1734149694", name:"陶柳", userType:"病人(中级用户)", birthday:"1991-05-05", registerTime:"2024-12-14 12:14:54", avatarUrl:"" },
  { id:"1721793117", name:"张艳妮", userType:"病人(中级用户)", birthday:"1986-07-24", registerTime:"2024-07-24 11:51:57", avatarUrl:"" },
  { id:"1735871962", name:"生产测试患者02", userType:"病人(中级用户)", birthday:"1994-01-03", registerTime:"2025-01-03 10:39:22", avatarUrl:"" },
]);

const filteredRows = computed(() => {
  if (!keyword.value) return rows.value;
  return rows.value.filter(
      r => r.id.includes(keyword.value) || r.name.includes(keyword.value)
  );
});

const pageCount = computed(() =>
    Math.max(1, Math.ceil(filteredRows.value.length / pageSize.value))
);

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return filteredRows.value.slice(start, start + pageSize.value);
});

const pageButtons = computed(() => {
  const total = pageCount.value;
  const cur = page.value;
  const max = 7;
  let left = Math.max(1, cur - Math.floor(max / 2));
  let right = Math.min(total, left + max - 1);
  left = Math.max(1, right - max + 1);
  return Array.from({ length: right - left + 1 }, (_, i) => left + i);
});

function onSearch() {
  page.value = 1;
}

function goBack() {
  router.back();
}
</script>

<style scoped>
/* === 以下样式：逐行复制自 PatientList.vue（未做任何改动） === */

.card {
  background:#fff;
  border:1px solid #d6e6f5;
  border-radius:12px;
  overflow:hidden;
}

.card-title {
  background:#f4fbff;
  border-bottom:1px solid #b6dcff;
  padding:14px 16px;
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.title-left {
  font-size:18px;
  font-weight:900;
  color:#0b4f8a;
}

.title-right {
  display:flex;
  gap:10px;
}

.card-body {
  padding:16px;
}

.input {
  width:260px;
  height:40px;
  border:1px solid #cfd6df;
  border-radius:8px;
  padding:0 12px;
}

.input:focus {
  border-color:#409eff;
  box-shadow:0 0 0 3px rgba(64,158,255,.15);
}

.btn {
  height:40px;
  padding:0 18px;
  border-radius:10px;
  border:none;
  font-weight:800;
  cursor:pointer;
}

.btn-primary {
  background:#409eff;
  color:#fff;
}

.btn-small {
  height:34px;
  padding:0 14px;
  border-radius:9px;
  white-space:nowrap;
}

.table-wrap {
  border:1px solid #d6e6f5;
  border-radius:10px;
  overflow:hidden;
}

.table {
  width:100%;
  border-collapse:collapse;
}

.table thead th {
  background:#eef6ff;
  font-weight:900;
  padding:12px 10px;
  text-align:center;
  border-bottom:1px solid #d6e6f5;
}

.table tbody td {
  padding:12px 10px;
  text-align:center;
  border-bottom:1px solid #eef2f7;
}

.table tbody tr:hover {
  background:#f7fbff;
}

.mono {
  font-family:monospace;
  font-weight:700;
}

.link {
  color:#2563eb;
  font-weight:800;
  text-decoration:none;
}

.avatar {
  width:44px;
  height:44px;
  border-radius:10px;
  object-fit:cover;
  border:1px solid #d1d5db;
}

.avatar-placeholder {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px dashed #c9d7e6;
  background: #f8fbff;
  display: grid;
  place-items: center;
  color: #6b7280;
  font-size: 12px;
  font-weight: 700;
}
/* 头像单元格：强制水平 + 垂直居中 */
.avatar-cell {
  display: flex;
  align-items: center;      /* 垂直居中 */
  justify-content: center;  /* 水平居中 */
  height: 100%;
}

.pager {
  margin-top:14px;
  display:flex;
  justify-content:space-between;
  flex-wrap:wrap;
}

.pager-btn,
.pager-num {
  height:34px;
  border-radius:8px;
  border:1px solid #cfd6df;
  background:#fff;
  font-weight:800;
}

.pager-num.active {
  background:#409eff;
  color:#fff;
}

.back {
  margin-top:18px;
  text-align:center;
}
</style>