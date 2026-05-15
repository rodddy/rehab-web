<template>
  <div class="wrap">
    <section class="card">
      <div class="card-hd">
        <div class="card-title">生成报告</div>
      </div>

      <div class="card-bd">
        <!-- 顶部说明（锁死：报告内容全选） -->
        <div class="hero">
          <div class="hero-title">
            生成 <span class="accent">患者测试账号(1587877608)</span> 的 PDF 报告
          </div>
          <div class="includes">
            <div class="includes-hd">报告将包含以下内容：</div>
            <ol class="includes-list">
              <li>病人的身份信息</li>
              <li>病人的康复健康档案</li>
              <li>病人的康复运动处方</li>
              <li>康复数据（你在下方表格勾选的记录）</li>
            </ol>
          </div>
        </div>

        <!-- 康复数据选择（上下布局：这一块放在下面） -->
        <div class="subcard">
          <div class="sub-hd flex-between">
            <span>康复数据</span>

            <div class="tools">
              <label class="mini-check">
                <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" />
                <span>全选本页</span>
              </label>

              <button class="btn ghost" @click="clearSelected">清空选择</button>
            </div>
          </div>

          <div class="sub-bd">
            <div class="table-wrap">
              <table class="table">
                <thead>
                <tr>
                  <th style="width:80px">ID</th>
                  <th style="width:200px">文件类型</th>
                  <th>文件名</th>
                  <th style="width:200px">日期</th>
                  <th style="width:90px">选择</th>
                </tr>
                </thead>

                <tbody>
                <tr v-for="row in rows" :key="row.id">
                  <td class="tc">{{ row.id }}</td>
                  <td class="tc">{{ row.type }}</td>
                  <td class="tc">{{ row.filename }}</td>
                  <td class="tc">{{ row.dateText }}</td>
                  <td class="tc">
                    <input type="checkbox" v-model="row.checked" @change="syncSelectAll" />
                  </td>
                </tr>

                <tr v-if="rows.length === 0">
                  <td colspan="5" class="empty">暂无数据</td>
                </tr>
                </tbody>
              </table>
            </div>

            <div class="pager">
              首页
              <a>1</a><a>2</a><a>3</a><a>4</a><a>5</a><a>6</a><a>7</a>
              尾页
              <span class="total">1/7页 共64条</span>
            </div>

            <div class="selected-tip">
              已选择 <b>{{ selectedCount }}</b> 条康复数据记录
            </div>
          </div>
        </div>

        <!-- 底部按钮 -->
        <div class="footer-bar">
          <button class="btn" @click="cancel">取消</button>
          <button class="btn btn-primary" @click="submit">提交</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// 表格数据（后续接接口替换）
const rows = reactive([
  {
    id: 1,
    type: "肩关节侧展90度",
    filename: "2026-01-21 11:19:53",
    dateText: "26年01月21日 11:19",
    checked: false,
  },
  {
    id: 2,
    type: "肩关节前屈90度",
    filename: "2026-01-21 11:16:24",
    dateText: "26年01月21日 11:16",
    checked: false,
  },
  {
    id: 3,
    type: "肘关节弯曲",
    filename: "2026-01-21 11:13:46",
    dateText: "26年01月21日 11:13",
    checked: false,
  },
  {
    id: 4,
    type: "肩关节内外旋",
    filename: "2026-01-21 11:11:57",
    dateText: "26年01月21日 11:11",
    checked: false,
  },
  {
    id: 10,
    type: "抓球运动",
    filename: "2026-01-21 10:59:25",
    dateText: "26年01月21日 10:59",
    checked: false,
  },
]);

const selectAll = ref(false);
const selectedCount = computed(() => rows.filter((r) => r.checked).length);

function toggleSelectAll() {
  rows.forEach((r) => (r.checked = selectAll.value));
}

function syncSelectAll() {
  selectAll.value = rows.length > 0 && rows.every((r) => r.checked);
}

function clearSelected() {
  rows.forEach((r) => (r.checked = false));
  selectAll.value = false;
}

function submit() {
  const pickedIds = rows.filter((r) => r.checked).map((r) => r.id);

  // 报告内容锁死全选（不让用户勾选）
  const payload = {
    patientId: "1587877608",
    includeIdentity: true,
    includeArchive: true,
    includePrescription: true,
    rehabDataIds: pickedIds,
  };

  // TODO: 后续接 PHP 接口 POST /api/report  payload
  alert(`提交成功（前端演示）\n康复数据条数：${pickedIds.length}`);
}

function cancel() {
  router.back();
}
</script>

<style scoped>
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
  font-weight: 900;
  color: #0b4f8a;
}

.card-bd {
  padding: 14px 16px 16px;
}

/* 顶部说明 */
.hero {
  border: 1px solid #dbeeff;
  background: #f4fbff;
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 14px;
}

.hero-title {
  font-weight: 900;
  color: #0b4f8a;
  font-size: 16px;
}

.accent {
  color: #dc2626;
}

.hero-sub {
  margin-top: 6px;
  color: #64748b;
  font-size: 12px;
}

.includes {
  margin-top: 10px;
  padding: 10px 12px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}

.includes-hd {
  font-weight: 900;
  color: #0b4f8a;
  margin-bottom: 8px;
}

.includes-list {
  margin: 0;
  padding-left: 18px;
  color: #111827;
  line-height: 1.9;
}

/* 表格卡片 */
.subcard {
  border: 1px solid #eef0f3;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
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
  align-items: center;
  justify-content: space-between;
}

.tools {
  display: inline-flex;
  gap: 10px;
  align-items: center;
}

.mini-check {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  font-weight: 800;
  color: #0b4f8a;
}

.sub-bd {
  padding: 12px;
}

.table-wrap {
  overflow: auto;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 900px;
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

.empty {
  text-align: center;
  padding: 18px 0;
  color: #64748b;
}

/* 分页 */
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

.selected-tip {
  margin-top: 10px;
  color: #0b4f8a;
  font-weight: 800;
}

/* 底部按钮 */
.footer-bar {
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid #eef2f7;
}

.btn {
  height: 34px;
  padding: 0 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  font-weight: 900;
  cursor: pointer;
}

.btn-primary {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

.ghost {
  height: 30px;
  border-radius: 999px;
  padding: 0 12px;
}
</style>