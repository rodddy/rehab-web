<template>
  <div class="page">
    <!-- 标题 -->
    <div class="page-title">
      留言板
      <span class="sub">（医生端）</span>
    </div>

    <!-- 上半部分：选择病人 + 写留言 -->
    <div class="panel-row">
      <!-- 左：病人选择 -->
      <div class="panel panel-left">
        <div class="panel-title">选择留言对象</div>

        <div class="patient-list">
          <label
              class="patient-item"
              v-for="p in patients"
              :key="p.id"
          >
            <input
                type="checkbox"
                v-model="selectedIds"
                :value="p.id"
            />
            <span>{{ p.name }}</span>
          </label>
        </div>
      </div>

      <!-- 右：留言输入 -->
      <div class="panel panel-right">
        <div class="panel-title">填写留言内容</div>

        <textarea
            class="textarea"
            v-model="message"
            placeholder="请输入留言内容"
        />

        <div class="actions">
          <button class="btn btn-primary" @click="submitMessage">
            留言
          </button>
        </div>
      </div>
    </div>

    <!-- 下半部分：留言记录 -->
    <div class="panel panel-full">
      <div class="panel-title">管理您的留言信息</div>

      <div class="table-card">
        <table class="table">
          <thead>
          <tr>
            <th>留言对象</th>
            <th>留言内容</th>
            <th>时间</th>
            <th>操作</th>
          </tr>
          </thead>

          <tbody>
          <tr v-for="m in messages" :key="m.id">
            <td class="td-center">{{ m.to }}</td>
            <td>{{ m.content }}</td>
            <td class="td-center">{{ m.time }}</td>
            <td class="td-center">
              <a class="link danger" href="javascript:;" @click="remove(m.id)">
                删除
              </a>
            </td>
          </tr>

          <tr v-if="messages.length === 0">
            <td colspan="4" class="empty">暂无留言</td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

/** 模拟病人列表（后面直接换接口） */
const patients = ref([
  { id: "1", name: "郑婷" },
  { id: "2", name: "张艳妮" },
  { id: "3", name: "患者测试账号" },
  { id: "4", name: "生产测试患者2号" },
]);

const selectedIds = ref([]);
const message = ref("");

/** 留言记录 */
const messages = ref([
  {
    id: 1,
    to: "患者测试账号",
    content: "现在是测试留言功能",
    time: "2025-01-22 10:37",
  },
]);

function submitMessage() {
  if (!selectedIds.value.length || !message.value) {
    alert("请选择病人并填写留言内容");
    return;
  }

  selectedIds.value.forEach((id) => {
    const p = patients.value.find((x) => x.id === id);
    messages.value.unshift({
      id: Date.now() + Math.random(),
      to: p.name,
      content: message.value,
      time: new Date().toLocaleString(),
    });
  });

  selectedIds.value = [];
  message.value = "";
}

function remove(id) {
  messages.value = messages.value.filter((m) => m.id !== id);
}
</script>

<style scoped>
/* 页面 */
.page {
  background: #fff;
  border: 1px solid #d7e6f2;
  border-radius: 10px;
  padding: 16px;
}

/* 标题 */
.page-title {
  background: #eaf4ff;
  border: 1px solid #cfe6ff;
  color: #0b3c7a;
  font-size: 22px;
  font-weight: 900;
  padding: 12px 14px;
  border-radius: 10px;
}
.sub {
  font-size: 14px;
  color: #4b6b95;
  margin-left: 8px;
}

/* 上半部分布局 */
.panel-row {
  display: flex;
  gap: 16px;
  margin-top: 14px;
}

/* 卡片 */
.panel {
  border: 1px solid #d7e6f2;
  border-radius: 10px;
  padding: 12px;
  background: #fff;
}

.panel-left {
  width: 40%;
}
.panel-right {
  flex: 1;
}
.panel-full {
  margin-top: 18px;
}

.panel-title {
  font-size: 16px;
  font-weight: 900;
  color: #2c3e50;
  margin-bottom: 10px;
}

/* 病人列表 */
.patient-list {
  max-height: 200px;
  overflow-y: auto;
}
.patient-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  font-weight: 700;
}

/* 留言输入 */
.textarea {
  width: 95%;
  height: 120px;
  border: 1px solid #cfd6de;
  border-radius: 8px;
  padding: 10px;
  resize: none;
  outline: none;
}

.actions {
  margin-top: 10px;
  text-align: right;
}

/* 表格 */
.table-card {
  border: 1px solid #d7e6f2;
  border-radius: 10px;
  overflow: hidden;
}
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th,
.table td {
  border: 1px solid #cfe0dc;
  padding: 10px;
}
.table th {
  background: #d7eef3;
  font-weight: 900;
  text-align: center;
}
.td-center {
  text-align: center;
}
.link {
  color: #0a35ff;
  font-weight: 900;
}
.link.danger {
  color: #e11d48;
}
.empty {
  text-align: center;
  padding: 14px;
  font-weight: 800;
}
</style>