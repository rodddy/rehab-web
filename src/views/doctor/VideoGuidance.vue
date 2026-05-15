<template>
  <div class="page">
    <!-- ① 选择病人并进行视频指导（上半块） -->
    <section class="card">
      <div class="card-title">
        <div class="title-left">选择您的病人并进行 视频指导</div>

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
              <!-- ✅ 列宽比例：对齐 PatientList.vue 的感觉 -->
              <th style="width: 160px;">成员ID</th>
              <th style="width: 120px;">姓名</th>
              <th>用户类型</th>
              <th style="width: 140px;">出生日期</th>
              <th style="width: 120px;">头像照</th>
              <th style="width: 120px;">操作</th>
            </tr>
            </thead>

            <tbody>
            <tr v-for="row in pagedRows" :key="row.id">
              <td class="mono">{{ row.id }}</td>

              <td>
                <a class="link" href="javascript:void(0)" @click="pickOne(row)">
                  {{ row.name }}
                </a>
              </td>

              <td>{{ row.userType }}</td>
              <td>{{ row.birthday }}</td>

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

              <td>
                <button class="btn-mini" @click="pickOne(row)">选择</button>
              </td>
            </tr>

            <tr v-if="pagedRows.length === 0">
              <td colspan="6" class="empty">暂无数据</td>
            </tr>
            </tbody>
          </table>
        </div>

        <!-- 分页：沿用 PatientList.vue 的布局风格 -->
        <div class="pager">
          <div class="pager-left">
            <button class="pager-btn" :disabled="page === 1" @click="page = 1">首页</button>
            <button class="pager-btn" :disabled="page === 1" @click="page--">上一页</button>
          </div>

          <div class="pager-mid">
            <button
                v-for="p in pageButtons"
                :key="p"
                class="pager-num"
                :class="{ active: p === page }"
                @click="page = p"
            >
              {{ p }}
            </button>
          </div>

          <div class="pager-right">
            <button class="pager-btn" :disabled="page === pageCount" @click="page++">下一页</button>
            <button class="pager-btn" :disabled="page === pageCount" @click="page = pageCount">尾页</button>
            <span class="pager-info">{{ page }}/{{ pageCount }}页 共{{ filteredRows.length }}条</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ② 选择病人并填写指导链接（下半块） -->
    <section class="card" style="margin-top: 14px;">
      <div class="card-title">
        <div class="title-left">选择您的病人并 填写指导链接</div>
      </div>

      <div class="card-body">
        <div class="table-wrap">
          <table class="table">
            <thead>
            <tr>
              <th style="width: 80px;"></th>
              <th>姓名</th>
              <th style="width: 520px;">链接</th>
            </tr>
            </thead>

            <tbody>
            <tr v-for="row in filteredRows" :key="'link-' + row.id">
              <td style="text-align:center;">
                <input type="checkbox" v-model="selectedMap[row.id]" />
              </td>

              <td style="text-align:center; font-weight:800;">
                {{ row.name }}
              </td>

              <td style="text-align:center;">
                <input
                    class="link-input"
                    v-model="linkMap[row.id]"
                    :disabled="!selectedMap[row.id]"
                    placeholder="请输入 / 粘贴视频指导链接"
                />
              </td>
            </tr>

            <tr v-if="filteredRows.length === 0">
              <td colspan="3" class="empty">暂无数据</td>
            </tr>
            </tbody>
          </table>
        </div>

        <div class="actions">
          <button class="btn2 btn-primary2" @click="submit">提交</button>
          <button class="btn2 btn-plain2" @click="resetAll">取消</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from "vue";

/** ✅ 先用假数据占位（你接 PHP 接口后直接替换 rows 即可） */
const rows = ref([
  { id: "1587877608", name: "患者测试账号", userType: "病人(中级用户)", birthday: "1966-08-11", avatarUrl: "" },
  { id: "1734149694", name: "陶柳", userType: "病人(中级用户)", birthday: "1991-05-05", avatarUrl: "" },
  { id: "1721793117", name: "张艳妮", userType: "病人(中级用户)", birthday: "1986-07-24", avatarUrl: "" },
  { id: "1735871962", name: "生产测试患者02", userType: "病人(中级用户)", birthday: "1994-01-03", avatarUrl: "" },
  { id: "1728452821", name: "生产测试患者2号", userType: "病人(中级用户)", birthday: "2024-10-09", avatarUrl: "" },
  { id: "1749740194", name: "测试患者3", userType: "病人(中级用户)", birthday: "1989-07-11", avatarUrl: "" },
  { id: "1724295579", name: "杨光", userType: "病人(中级用户)", birthday: "1987-01-10", avatarUrl: "" },
  { id: "1724046966", name: "郑婷", userType: "病人(中级用户)", birthday: "2024-08-16", avatarUrl: "" },
]);

const keyword = ref("");

// ✅ 勾选 & 链接（按 row.id 建 key）
const selectedMap = reactive({});
const linkMap = reactive({});
rows.value.forEach((r) => {
  if (selectedMap[r.id] === undefined) selectedMap[r.id] = false;
  if (linkMap[r.id] === undefined) linkMap[r.id] = "";
});

/** 搜索过滤 */
const filteredRows = computed(() => {
  const k = keyword.value.trim();
  if (!k) return rows.value;
  return rows.value.filter((r) => r.id.includes(k) || r.name.includes(k));
});

/** 分页（同 PatientList.vue） */
const page = ref(1);
const pageSize = ref(8);

const pageCount = computed(() => Math.max(1, Math.ceil(filteredRows.value.length / pageSize.value)));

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

  const arr = [];
  for (let i = left; i <= right; i++) arr.push(i);
  return arr;
});

function onSearch() {
  page.value = 1;
  // TODO: 接口版：这里调用后端刷新 rows
}

/** 点击“选择”：自动勾选并滚动到下半块（可选） */
function pickOne(row) {
  selectedMap[row.id] = true;
  // 这里不强制滚动，避免你说“别乱动结构”
}

function submit() {
  // ✅ 占位：后续你接 API
  const selectedIds = Object.keys(selectedMap).filter((id) => selectedMap[id]);

  if (selectedIds.length === 0) {
    alert("请先勾选病人。");
    return;
  }

  const empty = selectedIds.filter((id) => !linkMap[id] || !linkMap[id].trim());
  if (empty.length) {
    alert("已勾选的病人请填写指导链接。");
    return;
  }

  const payload = selectedIds.map((id) => ({
    patientId: id,
    link: linkMap[id].trim(),
  }));

  console.log("video guidance submit:", payload);
  alert("提交成功（占位）");
}

function resetAll() {
  Object.keys(selectedMap).forEach((k) => (selectedMap[k] = false));
  Object.keys(linkMap).forEach((k) => (linkMap[k] = ""));
}
</script>

<style scoped>
/* ✅ 这份样式基本“复制” PatientList.vue 的医生端风格，保证一致 */

.page {
  padding: 0;
}

/* 卡片 */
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

/* 输入框/按钮 */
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

/* 小按钮：表格“选择” */
.btn-mini {
  height: 30px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #cfd6df;
  background: #fff;
  cursor: pointer;
  font-weight: 900;
}

.btn-mini:hover {
  background: #f3f7ff;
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
  vertical-align: middle;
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

/* ✅ 头像列：与 PatientList.vue 一致，确保居中 */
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

/* 下半块链接输入 */
.link-input {
  width: 92%;
  height: 40px;
  border: 1px solid #cfd6df;
  border-radius: 8px;
  padding: 0 12px;
  outline: none;
  box-sizing: border-box;
}

.link-input:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.15);
}

.link-input:disabled {
  background: #f3f4f6;
  color: #9ca3af;
  cursor: not-allowed;
}

/* 底部按钮：保持医生端更“素”的感觉 */
.actions {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-top: 16px;
}

.btn2 {
  height: 34px;
  padding: 0 18px;
  border-radius: 8px;
  border: 1px solid #cfd6df;
  cursor: pointer;
  font-weight: 900;
}

.btn-primary2 {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

.btn-plain2 {
  background: #fff;
  color: #111827;
}

.btn-plain2:hover {
  background: #f3f7ff;
}
</style>