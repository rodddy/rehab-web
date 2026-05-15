<template>
  <div class="page">
    <section class="card">
      <div class="card-title">
        <div class="title-left">选择您的病人并查看其详细资料</div>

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

      <div class="card-body">
        <div class="table-wrap">
          <table class="table">
            <thead>
            <tr>
              <th style="width: 160px;">成员ID</th>
              <th style="width: 120px;">姓名</th>
              <th>用户类型</th>
              <th style="width: 140px;">出生日期</th>
              <th style="width: 180px;">注册日期</th>
              <th style="width: 120px;">头像照</th>
            </tr>
            </thead>

            <tbody>
            <tr v-for="row in pagedRows" :key="row.id">
              <td class="mono">{{ row.id }}</td>

              <td>
                <a class="link" href="javascript:void(0)" @click="goDetail(row)">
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
              <td colspan="6" class="empty">暂无数据</td>
            </tr>
            </tbody>
          </table>
        </div>

        <!-- 分页（占位：你接后端时替换 total/pageSize/page） -->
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
            <span class="pager-info"> {{ page }}/{{ pageCount }}页 共{{ filteredRows.length }}条</span>
          </div>
        </div>

        <div class="back">
          <a class="link" href="javascript:void(0)" @click="goBack">&lt;&lt;返回上一步</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

/** 先用假数据占位（后面用接口替换） */
const rows = ref([
  { id: "1587877608", name: "患者测试账号", userType: "病人(中级用户)", birthday: "1966-08-11", registerTime: "2024-08-21", avatarUrl: "" },
  { id: "1734149694", name: "陶柳", userType: "病人(中级用户)", birthday: "1991-05-05", registerTime: "2024-12-14 12:14:54", avatarUrl: "" },
  { id: "1721793117", name: "张艳妮", userType: "病人(中级用户)", birthday: "1986-07-24", registerTime: "2024-07-24 11:51:57", avatarUrl: "" },
  { id: "1735871962", name: "生产测试患者02", userType: "病人(中级用户)", birthday: "1994-01-03", registerTime: "2025-01-03 10:39:22", avatarUrl: "" },
  { id: "1728452821", name: "生产测试患者2号", userType: "病人(中级用户)", birthday: "2024-10-09", registerTime: "2024-10-09 13:47:01", avatarUrl: "" },
  { id: "1749740194", name: "测试患者3", userType: "病人(中级用户)", birthday: "1989-07-11", registerTime: "2025-06-12 22:56:34", avatarUrl: "" },
  { id: "1724295579", name: "杨光", userType: "病人(中级用户)", birthday: "1987-01-10", registerTime: "2024-08-22 10:59:39", avatarUrl: "" },
  { id: "1724046966", name: "郑婷", userType: "病人(中级用户)", birthday: "2024-08-16", registerTime: "2024-08-19 13:56:06", avatarUrl: "" },
]);

const keyword = ref("");

/** 分页 */
const page = ref(1);
const pageSize = ref(8);

const filteredRows = computed(() => {
  const k = keyword.value.trim();
  if (!k) return rows.value;
  return rows.value.filter((r) => r.id.includes(k) || r.name.includes(k));
});

const pageCount = computed(() => {
  const total = filteredRows.value.length;
  return Math.max(1, Math.ceil(total / pageSize.value));
});

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return filteredRows.value.slice(start, start + pageSize.value);
});

/** 页码按钮：最多显示 7 个 */
const pageButtons = computed(() => {
  const total = pageCount.value;
  const cur = page.value;
  const max = 7;
  let left = Math.max(1, cur - Math.floor(max / 2));
  let right = Math.min(total, left + max - 1);
  left = Math.max(1, right - max + 1);

  const arr = [];
  for (let i = left; i <= right; i++) arr.push(i);
  return arr;
});

function onSearch() {
  page.value = 1;
  // TODO: 你接接口后，在这里请求后端
}

function goDetail(row) {
  // TODO: 你实际的详情路由自己定
  // 例如：router.push(`/app/doctor/patient/${row.id}`)
  alert(`进入病人详情（占位）：${row.name} (${row.id})`);
}

function goBack() {
  router.back();
}
</script>

<style scoped>
.page {
  padding: 0;
}

/* 卡片（医生端风格） */
.card {
  background: #ffffff;
  border: 1px solid #d6e6f5;
  border-radius: 12px;
  overflow: hidden;
}

.card-title {
  background: #f4fbff;
  border-bottom: 1px solid #b6dcff;
  padding: 14px 16px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.title-left {
  font-weight: 900;
  color: #0b4f8a;
  font-size: 18px;
}

.title-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card-body {
  padding: 16px;
}

/* 输入框/按钮（与医生端一致） */
.input {
  width: 260px;
  height: 40px;
  border: 1px solid #cfd6df;
  border-radius: 8px;
  padding: 0 12px;
  outline: none;
  box-sizing: border-box;
}

.input:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.15);
}

.btn {
  height: 40px;
  padding: 0 18px;
  border-radius: 10px;
  border: 1px solid transparent;
  cursor: pointer;
  font-weight: 800;
}

.btn-primary {
  background: #409eff;
  color: #fff;
}

/* 表格 */
.table-wrap {
  border: 1px solid #d6e6f5;
  border-radius: 10px;
  overflow: hidden;
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}

.table thead th {
  background: #eef6ff;
  color: #1f3b57;
  font-weight: 900;
  padding: 12px 10px;
  border-bottom: 1px solid #d6e6f5;
  text-align: center;
}

.table tbody td {
  padding: 12px 10px;
  border-bottom: 1px solid #eef2f7;
  text-align: center;
  color: #111827;
}

.table tbody tr:hover {
  background: #f7fbff;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-weight: 700;
}

.link {
  color: #2563eb;
  font-weight: 800;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
}

.avatar-cell {
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid #d1d5db;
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

.empty {
  padding: 20px !important;
  color: #6b7280;
}

/* 分页 */
.pager {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.pager-btn {
  height: 34px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #cfd6df;
  background: #fff;
  cursor: pointer;
  font-weight: 800;
}

.pager-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pager-num {
  height: 34px;
  min-width: 34px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid #cfd6df;
  background: #fff;
  cursor: pointer;
  font-weight: 900;
}

.pager-num.active {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

.pager-info {
  margin-left: 10px;
  color: #374151;
  font-weight: 700;
}

.back {
  margin-top: 18px;
  text-align: center;
}
</style>