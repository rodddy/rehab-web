<template>
  <div class="wrap">
    <section class="card">
      <div class="card-hd">
        <div class="card-title">评估数据</div>
      </div>

      <div class="card-bd">
        <!-- 时间筛选 -->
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

              <button class="btn btn-primary" @click="query">选定</button>
            </div>
          </div>
        </div>

        <!-- 病人服务区 -->
        <div class="subcard">
          <div class="sub-hd flex-between">
            <span>病人服务区</span>

            <span class="sort-links">
              <button
                  class="sort-btn"
                  :class="{ active: sortMode === 'time' }"
                  @click="setSort('time')"
              >
                按时间排序
              </button>
              <span class="sep">|</span>
              <button
                  class="sort-btn"
                  :class="{ active: sortMode === 'score' }"
                  @click="setSort('score')"
              >
                按得分排序
              </button>

              <button class="sort-dir" @click="toggleDir">
                {{ sortDir === "desc" ? "降序" : "升序" }}
              </button>
            </span>
          </div>

          <div class="sub-bd">
            <div class="table-wrap">
              <table class="table">
                <thead>
                <tr>
                  <th style="width:80px">ID</th>
                  <th>训练时间</th>
                  <th style="width:120px">得分</th>
                  <th style="width:120px">操作</th>
                </tr>
                </thead>

                <tbody>
                <tr v-for="row in sortedRows" :key="row.id">
                  <td class="tc">{{ row.id }}</td>
                  <td class="tc">{{ row.trainTime }}</td>
                  <td class="tc">{{ row.score }}</td>
                  <td class="tc">
                    <a class="op" @click="view(row)">查看</a>
                  </td>
                </tr>

                <tr v-if="sortedRows.length === 0">
                  <td colspan="4" class="empty">暂无评估数据</td>
                </tr>
                </tbody>
              </table>
            </div>

            <!-- 分页 -->
            <div class="pager">
              首页
              <a>1</a><a>2</a><a>3</a><a>4</a><a>5</a>
              尾页
              <span class="total">1/5页 共43条</span>
            </div>
          </div>
        </div>

        <div class="back">
          <a @click="goBack">&lt;&lt;返回上一步</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const filters = reactive({
  start: "2025-12-23T00:00",
  end: "2026-01-23T23:59",
});

const sortMode = ref("time");
const sortDir = ref("desc");

const rows = ref([
  { id: 1, trainTime: "2026-01-21 10:17:45", score: 66 },
  { id: 2, trainTime: "2026-01-20 16:39:17", score: 0 },
  { id: 3, trainTime: "2026-01-20 16:36:38", score: 0 },
  { id: 4, trainTime: "2026-01-20 16:32:26", score: 0 },
  { id: 7, trainTime: "2026-01-20 16:24:36", score: 45 },
  { id: 10, trainTime: "2026-01-20 15:58:35", score: 0 },
]);

function toTS(s) {
  return new Date(s.replace(" ", "T")).getTime() || 0;
}

const sortedRows = computed(() => {
  const list = [...rows.value];

  list.sort((a, b) => {
    let v1, v2;

    if (sortMode.value === "time") {
      v1 = toTS(a.trainTime);
      v2 = toTS(b.trainTime);
    } else {
      v1 = a.score;
      v2 = b.score;
    }

    return sortDir.value === "asc" ? v1 - v2 : v2 - v1;
  });

  return list;
});

function setSort(mode) {
  sortMode.value = mode;
}

function toggleDir() {
  sortDir.value = sortDir.value === "desc" ? "asc" : "desc";
}

function query() {
  alert(`查询：${filters.start} ~ ${filters.end}`);
}

function view(row) {
  alert(`查看评估记录 ID=${row.id}`);
}

function goBack() {
  router.back();
}
</script>
<style scoped>
/* ===== 通用 ===== */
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

/* ===== 子卡片 ===== */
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

/* ===== 时间筛选（居中） ===== */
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
  font-weight: 900;
  cursor: pointer;
}

.btn-primary {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

/* ===== 排序区 ===== */
.sort-links {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.sort-btn {
  border: none;
  background: transparent;
  padding: 4px 6px;
  font-weight: 900;
  color: #1d4ed8;
  cursor: pointer;
}

.sort-btn.active {
  color: #0b4f8a;
  text-decoration: underline;
}

.sep {
  color: #9ca3af;
  font-weight: 700;
}

.sort-dir {
  margin-left: 10px;
  height: 28px;
  padding: 0 10px;
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  background: #fff;
  font-weight: 900;
  cursor: pointer;
  color: #0b4f8a;
}

/* ===== 表格 ===== */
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

/* ===== 分页 ===== */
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

/* ===== 返回 ===== */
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
}
</style>