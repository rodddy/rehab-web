<template>
  <div class="wrap">
    <!-- 康复处方 -->
    <section class="card">
      <div class="card-hd">
        <div class="card-title">康复处方</div>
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

        <!-- 处方列表 -->
        <div class="subcard">
          <div class="sub-hd">康复运动处方</div>
          <div class="sub-bd">
            <div class="table-wrap">
              <table class="table">
                <thead>
                <tr>
                  <th style="width: 90px">ID</th>
                  <th style="width: 260px">医生</th>
                  <th>康复运动处方</th>
                  <th style="width: 200px">日期</th>
                  <th style="width: 130px">操作</th>
                </tr>
                </thead>

                <tbody>
                <tr v-for="row in rows" :key="row.id">
                  <td class="tc">{{ row.id }}</td>
                  <td class="tc">{{ row.doctor }}</td>
                  <td class="tc">{{ row.prescription }}</td>
                  <td class="tc">{{ row.time }}</td>
                  <td class="tc">
                    <button class="btn-small" @click="view(row)">查看</button>
                    <button class="btn-small danger" @click="remove(row)">删除</button>
                  </td>
                </tr>

                <tr v-if="rows.length === 0">
                  <td colspan="5" class="empty">暂无处方</td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="back">
          <a href="javascript:void(0)" @click="goBack">&lt;&lt;返回上一步</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import { Server } from "@/config/server";

const router = useRouter();

/**
 * 读取登录信息（兼容旧 key）。
 * 你现在登录页已写入：sessionStorage.username / sessionStorage.password_md5
 * 同时也会写入 result/loginResult（包含 PatientId 等）。
 */
function getLoginResult() {
  const raw =
    sessionStorage.getItem("loginResult") ||
    sessionStorage.getItem("result") ||
    localStorage.getItem("loginResult") ||
    localStorage.getItem("result");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const loginResult = getLoginResult();
const username = sessionStorage.getItem("username") || "";
const passwordMd5 = sessionStorage.getItem("password_md5") || "";
const patientId = String(loginResult?.PatientId || sessionStorage.getItem("CurrentPatientId") || "");

/** 时间筛选：两个框就够（接口本身不支持按时间过滤，这里只是 UI 保留） */
const filters = reactive({
  start: "2010-01-01T00:00",
  end: new Date().toISOString().slice(0, 16),
});

/** 表格数据：由后端 action=get_comment 返回 */
const rows = ref([]);

function normalizeResData(data) {
  // 后端 content-type 可能是 text/html，但 body 实际是 JSON
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return { raw: data };
    }
  }
  return data || {};
}

async function loadPrescription() {
  // 没登录信息就不请求
  if (!username || !passwordMd5 || !patientId) {
    rows.value = [];
    return;
  }

  const body = new URLSearchParams();
  body.append("action", "get_comment");
  body.append("username", username);
  body.append("password", passwordMd5);
  body.append("patientId", patientId);

  try {
    const res = await axios.post(Server.patient, body, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      withCredentials: true,
    });

    const data = normalizeResData(res.data);
    if (String(data.Flag) !== "1") {
      rows.value = [];
      if (data.Message) alert(data.Message);
      return;
    }

    const doctor = String(data.doctor || data.Doctor || "—");
    const prescription = String(data.Comments || data.Comment || "");
    const time = String(data.DateTime || data.datetime || "");

    rows.value = [
      {
        id: 1,
        doctor,
        prescription,
        time,
      },
    ];
  } catch (e) {
    console.error("get_comment failed:", e);
    rows.value = [];
    alert("处方加载失败，请稍后重试");
  }
}

function query() {
  // 旧接口不支持时间筛选，这里按“选定”触发刷新
  loadPrescription();
}

function view(row) {
  alert(`查看处方：\nID=${row.id}\n${row.prescription}`);
}

function remove(row) {
  // 这里先不做真实删除（你说后端不能改/先不做保存），仅前端移除。
  if (!confirm(`确认删除处方 ID=${row.id} ?`)) return;
  rows.value = rows.value.filter((x) => x.id !== row.id);
}

function goBack() {
  router.back();
}

onMounted(() => {
  loadPrescription();
});
</script>

<style scoped>
.wrap {
  max-width: 1220px;
  margin: 0 auto;
  padding: 10px 10px 24px;
}

.card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
}

.card-hd {
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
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
  background: #fff;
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
.sub-bd {
  padding: 14px 12px;
}

/* 时间筛选区 */
.filter-row {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-item {
  display: grid;
  grid-template-columns: 92px 260px;
  align-items: center;
  column-gap: 10px;
}

.lbl2 {
  text-align: right;
  font-weight: 800;
  color: #111827;
}

.ctl {
  width: 100%;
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

.filter-hint {
  margin-top: 10px;
  font-size: 12px;
  color: #64748b;
}

/* 按钮 */
.btn {
  height: 34px;
  padding: 0 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  font-weight: 800;
  cursor: pointer;
}
.btn-primary {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

/* 表格 */
.table-wrap {
  overflow: auto;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 860px;
  background: #fff;
}

.table thead th {
  background: #eaf6ff;
  color: #0b4f8a;
  font-weight: 900;
  border-bottom: 1px solid #cfe7ff;
  padding: 12px 10px;
  text-align: center;
}

.table td {
  border-top: 1px solid #eef2f7;
  padding: 12px 10px;
  vertical-align: middle;
}

.tc {
  text-align: center;
}

.empty {
  text-align: center;
  color: #64748b;
  padding: 18px 0;
}

.btn-small {
  height: 30px;
  padding: 0 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  font-weight: 800;
  cursor: pointer;
  margin: 0 4px;
}
.btn-small:hover {
  border-color: #9ca3af;
}
.btn-small.danger {
  border-color: #f1b4b4;
  color: #b91c1c;
}
.btn-small.danger:hover {
  border-color: #ef4444;
}

/* 返回 */
.back {
  text-align: center;
  padding-top: 18px;
}
.back a {
  color: #1d4ed8;
  font-weight: 900;
  text-decoration: none;
}

/* 小屏适配 */
@media (max-width: 640px) {
  .filter-item {
    grid-template-columns: 92px 1fr;
    width: 100%;
  }
}
</style>