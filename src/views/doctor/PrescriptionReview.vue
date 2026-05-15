<template>
  <div class="wrap">
    <div class="card">
      <div class="card-hd">
        <div class="card-title">待审核运动处方</div>
      </div>

      <div class="card-bd">
        <!-- 时间区域：按 EvalData 的样式 -->
        <div class="subcard">
          <div class="sub-hd">选择查看内容的时间区域</div>
          <div class="sub-bd">
            <div class="filter-row">
              <div class="filter-item">
                <div class="lbl2">起始日期：</div>
                <input class="ctl" type="datetime-local" v-model="filters.start" />
              </div>

              <div class="filter-item">
                <div class="lbl2">截止日期：</div>
                <input class="ctl" type="datetime-local" v-model="filters.end" />
              </div>

              <button class="btn btn-primary" @click="applyRange">选定</button>
            </div>
          </div>
        </div>

        <!-- 列表 -->
        <div class="subcard">
          <div class="sub-hd flex-between">
            <span>待审核处方列表</span>

            <div class="search">
              <input
                class="ctl ctl-search"
                v-model="keyword"
                placeholder="输入患者姓名或ID"
                @keyup.enter="onSearch"
              />
              <button class="btn btn-primary" @click="onSearch">搜索</button>
            </div>
          </div>

          <div class="sub-bd">
            <div class="table-wrap">
              <table class="table">
                <thead>
                  <tr>
                    <th style="width: 160px;">用户ID</th>
                    <th style="width: 170px;">患者名称</th>
                    <th>康复运动处方</th>
                    <th style="width: 170px;">日期</th>
                    <th style="width: 170px;">操作</th>
                  </tr>
                </thead>

                <tbody>
                  <tr v-for="row in pagedRows" :key="row._key">
                    <td class="tc mono">{{ row.id }}</td>
                    <td class="tc">
                      <span class="name">{{ row.name }}</span>
                    </td>
                    <td class="prescription">{{ row.prescription }}</td>
                    <td class="tc">{{ row.timeText }}</td>
                    <td class="tc">
                      <a class="op" @click="agree(row)">同意</a>
                      <a class="op" @click="edit(row)">修改</a>
                      <a class="op danger" @click="reject(row)">不同意</a>
                    </td>
                  </tr>

                  <tr v-if="pagedRows.length === 0">
                    <td colspan="5" class="empty">暂无待审核处方</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- 分页：按旧站风格 -->
            <div class="pager">
              首页
              <a v-for="p in pageButtons" :key="p" @click="goPage(p)" :style="p===page ? 'color:#dc2626;font-weight:900' : ''">{{ p }}</a>
              尾页
              <span class="total">{{ page }}/{{ pageCount }}页 共{{ filteredRows.length }}条</span>
            </div>

            <div class="back">
              <a @click="goBack">&lt;&lt;返回上一步</a>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

/** 时间筛选：按 EvalData（datetime-local） */
const filters = ref({
  start: "2010-01-01T00:00",
  end: new Date().toISOString().slice(0, 16),
});

const keyword = ref("");

const page = ref(1);
const pageSize = ref(10);

/** 假数据：你接接口后替换 */
const rows = ref([
  {
    id: "1587877608",
    name: "患者测试账号",
    timeText: "26年01月23日 14:30",
    prescription:
      "16.下蹲训练:每天1次,每次1组,每组10遍;17.肘关节弯曲:每天1次,每次1组,每组10遍;21.前臂静置旋转:每天1次,每次1组,每组10遍;8.曲压旋前旋后:每天1次,每次1组,每组10遍;18.肩关节前屈90度:每天1次,每次1组,每组10遍;",
  },
  {
    id: "1587877608",
    name: "患者测试账号",
    timeText: "26年01月23日 09:44",
    prescription:
      "16.下蹲训练:每天1次,每次1组,每组10遍;17.肘关节弯曲:每天1次,每次1组,每组10遍;",
  },
  {
    id: "1587877608",
    name: "患者测试账号",
    timeText: "26年01月22日 16:28",
    prescription:
      "16.下蹲训练:每天1次,每次1组,每组10遍;8.曲压旋前旋后:每天1次,每次1组,每组10遍;",
  },
  {
    id: "1587877608",
    name: "患者测试账号",
    timeText: "26年01月22日 15:37",
    prescription: "9.肘关节屈曲触头:每天1次,每次1组,每组10遍",
  },
]);

/** 给 v-for 的 key */
const normalizedRows = computed(() =>
  rows.value.map((r, i) => ({ ...r, _key: `${r.id}-${r.timeText}-${i}` }))
);

/** 过滤（姓名/ID/处方关键字） */
const filteredRows = computed(() => {
  const k = keyword.value.trim();
  if (!k) return normalizedRows.value;
  return normalizedRows.value.filter(
    (r) =>
      String(r.id).includes(k) ||
      String(r.name).includes(k) ||
      String(r.prescription || "").includes(k)
  );
});

/** 分页 */
const pageCount = computed(() => Math.max(1, Math.ceil(filteredRows.value.length / pageSize.value)));

const pagedRows = computed(() => {
  const p = Math.min(page.value, pageCount.value);
  const start = (p - 1) * pageSize.value;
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

function goPage(p) {
  page.value = p;
}

function onSearch() {
  page.value = 1;
}

/** 仅刷新条件（后续你接 API 时，把 filters.start/end 带上去） */
function applyRange() {
  page.value = 1;
  // TODO: 接口查询：filters.value.start / filters.value.end
}

/** 操作：先占位（你后续接 API） */
function agree(row) {
  alert(`同意：${row.id} ${row.name} ${row.timeText}`);
}
function edit(row) {
  router.push(`/app/doctor/prescription/edit?patientId=${row.id}&time=${encodeURIComponent(row.timeText)}`);
}
function reject(row) {
  alert(`不同意：${row.id} ${row.name} ${row.timeText}`);
}

function goBack() {
  router.back();
}
</script>

<style scoped>
/* ===== 直接沿用 EvalData.vue 的风格（保证“正常点”） ===== */
.wrap {
  max-width: 1220px;
  margin: 0 auto;
  padding: 10px 10px 24px;
}

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
}

.card-hd {
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  background: #eaf6ff;
  border-bottom: 1px solid #b6dcff;
}

.card-title {
  font-size: 18px;
  font-weight: 800;
  color: #0b4f8a;
}

.card-bd {
  padding: 14px 16px 16px;
}

/* 子卡片 */
.subcard {
  border: 1px solid #eef0f3;
  border-radius: 10px;
  margin-bottom: 14px;
  overflow: hidden;
}

.sub-hd {
  padding: 10px 12px;
  background: #f4fbff;
  border-bottom: 1px solid #dbeeff;
  font-weight: 900;
  color: #0b4f8a;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sub-bd {
  padding: 14px 12px;
}

/* 时间筛选（居中）：按 EvalData */
.filter-row {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-item {
  display: grid;
  grid-template-columns: 92px 240px;
  align-items: center;
}

.lbl2 {
  text-align: right;
  font-weight: 800;
  color: #111827;
}

.ctl {
  height: 34px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 0 10px;
  font-size: 13.5px;
  background: #fff;
  outline: none;
}

.ctl:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.15);
}

.btn {
  height: 34px;
  padding: 0 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-weight: 800;
}

.btn-primary {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

/* 搜索 */
.search {
  display: flex;
  gap: 10px;
  align-items: center;
}
.ctl-search {
  width: 260px;
}

/* 表格：按 EvalData */
.table-wrap {
  overflow: auto;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 980px;
}

.table th {
  background: #eaf6ff;
  border-bottom: 1px solid #cfe7ff;
  padding: 12px;
  text-align: center;
  font-weight: 900;
  color: #0b4f8a;
}

.table td {
  border-top: 1px solid #eef2f7;
  padding: 12px;
}

.tc {
  text-align: center;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New",
    monospace;
  font-weight: 800;
}

.name {
  font-weight: 900;
  color: #1d4ed8;
}

.prescription {
  text-align: left;
  white-space: normal;
  word-break: break-word;
  line-height: 1.6;
  font-weight: 700;
  color: #111827;
}

.op {
  color: #1d4ed8;
  font-weight: 900;
  margin: 0 6px;
  cursor: pointer;
}

.op.danger {
  color: #dc2626;
}

.empty {
  text-align: center;
  padding: 18px 0;
  color: #64748b;
}

/* 分页：旧站样式 */
.pager {
  text-align: right;
  margin-top: 12px;
  font-size: 14px;
}

.pager a {
  margin: 0 4px;
  color: #1d4ed8;
  cursor: pointer;
}

.total {
  margin-left: 10px;
  color: #64748b;
}

/* 返回 */
.back {
  text-align: center;
  margin-top: 18px;
}

.back a {
  color: #1d4ed8;
  font-weight: 900;
  cursor: pointer;
}

/* 小屏适配 */
@media (max-width: 640px) {
  .filter-item {
    grid-template-columns: 92px 1fr;
    width: 100%;
  }
  .ctl-search {
    width: 100%;
  }
  .search {
    width: 100%;
  }
}
</style>
