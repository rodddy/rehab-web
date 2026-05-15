<template>
  <div class="wrap">
    <section class="card">
      <div class="card-hd">
        <div class="card-title">信息反馈</div>
      </div>

      <div class="card-bd">
        <!-- 顶部：发送留言 -->
        <div class="compose">
          <!-- 左：选择对象 -->
          <div class="compose-left">
            <div class="section-title">选择留言对象</div>

            <div class="target-list">
              <label class="target-item" v-for="u in targets" :key="u.id">
                <input type="checkbox" v-model="u.checked" />
                <span class="target-name">{{ u.name }}</span>
                <span class="target-role">{{ u.role }}</span>
              </label>
            </div>
          </div>

          <!-- 右：输入留言 -->
          <div class="compose-right">
            <div class="section-title">输入留言</div>

            <textarea
                class="textarea"
                v-model.trim="messageText"
                placeholder="请输入留言内容…"
                rows="6"
            />

            <div class="compose-actions">
              <div class="counter" :class="{ warn: messageText.length > 200 }">
                {{ messageText.length }}/200
              </div>
              <button class="btn" @click="clear">清空</button>
              <button class="btn btn-primary" @click="send">留言</button>
            </div>
          </div>
        </div>

        <!-- 下方：留言管理 -->
        <div class="subcard">
          <div class="sub-hd">管理您的留言信息</div>
          <div class="sub-bd">
            <div class="msg-list">
              <div class="msg-card" v-for="m in messages" :key="m.id">
                <div class="avatar">
                  <img v-if="m.avatar" :src="m.avatar" alt="avatar" />
                  <div v-else class="avatar-ph">头像</div>
                </div>

                <div class="msg-main">
                  <div class="msg-top">
                    <div class="msg-to">
                      <span class="to-label">{{ m.toLabel }}</span>
                      <span class="to-name">{{ m.toName }}</span>
                    </div>

                    <div class="msg-actions">
                      <button v-if="m.canReply" class="link" @click="reply(m)">回复</button>
                      <button class="link danger" @click="remove(m)">删除</button>
                    </div>
                  </div>

                  <div class="msg-content">{{ m.content }}</div>

                  <div class="msg-meta">
                    <span class="time">{{ m.time }}</span>
                  </div>

                  <!-- 回复输入（前端占位） -->
                  <div v-if="replyingId === m.id" class="reply-box">
                    <input
                        class="ctl"
                        v-model.trim="replyText"
                        placeholder="输入回复内容…"
                    />
                    <button class="btn-small" @click="cancelReply">取消</button>
                    <button class="btn-small primary" @click="submitReply(m)">
                      发送回复
                    </button>
                  </div>
                </div>
              </div>

              <div v-if="messages.length === 0" class="empty">暂无留言</div>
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
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

/** 留言对象（旧页的“生产测试医生”勾选） */
const targets = reactive([
  { id: 1, name: "生产测试医生", role: "（西安高新医院,康复科）", checked: true },
  // 你后续可从接口拉更多对象
]);

/** 留言输入 */
const messageText = ref("");

/** 留言列表（后续接接口替换） */
const messages = ref([
  {
    id: 101,
    avatar: "",
    toLabel: "你对留言：",
    toName: "生产测试医生",
    content: "现在是测试留言功能",
    time: "25年12月04日 10:37",
    canReply: false,
  },
  {
    id: 102,
    avatar: "",
    toLabel: "你对自己留言：",
    toName: "",
    content: "你好",
    time: "24年06月27日 23:43",
    canReply: false,
  },
  {
    id: 103,
    avatar: "",
    toLabel: "你对留言：",
    toName: "生产测试医生",
    content: "康复训练已有一定成效",
    time: "23年07月18日 15:37",
    canReply: false,
  },
  {
    id: 104,
    avatar: "",
    toLabel: "对你留言：",
    toName: "生产测试医生",
    content: "祝早日康复！",
    time: "23年07月13日 11:39",
    canReply: true,
  },
]);

/** 回复 */
const replyingId = ref(null);
const replyText = ref("");

function clear() {
  messageText.value = "";
}

function send() {
  if (!messageText.value) {
    alert("请输入留言内容");
    return;
  }
  if (messageText.value.length > 200) {
    alert("留言内容不能超过 200 字");
    return;
  }

  const checked = targets.filter((t) => t.checked);
  const toName = checked.length ? checked.map((x) => x.name).join("、") : "自己";

  // TODO: 后续接 PHP：POST /api/feedback  {toIds, content}
  messages.value.unshift({
    id: Date.now(),
    avatar: "",
    toLabel: checked.length ? "你对留言：" : "你对自己留言：",
    toName: checked.length ? toName : "",
    content: messageText.value,
    time: new Date().toLocaleString(),
    canReply: false,
  });

  messageText.value = "";
}

function remove(m) {
  if (!confirm("确认删除这条留言？")) return;
  // TODO: 后续接 PHP：DELETE /api/feedback/:id
  messages.value = messages.value.filter((x) => x.id !== m.id);
}

function reply(m) {
  replyingId.value = m.id;
  replyText.value = "";
}

function cancelReply() {
  replyingId.value = null;
  replyText.value = "";
}

function submitReply(m) {
  if (!replyText.value) return alert("请输入回复内容");
  // TODO: 后续接 PHP：POST /api/feedback/:id/reply
  alert(`已回复：${replyText.value}`);
  cancelReply();
}

function goBack() {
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

/* 上部：发送区域 */
.compose {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 14px;
  margin-bottom: 14px;
}

.compose-left,
.compose-right {
  border: 1px solid #eef0f3;
  border-radius: 10px;
  background: #fff;
  padding: 12px;
}

.section-title {
  font-weight: 900;
  color: #0b4f8a;
  margin-bottom: 10px;
}

.target-list {
  display: grid;
  gap: 10px;
}

.target-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 10px;
  border: 1px solid #eef2f7;
  border-radius: 10px;
  background: #f9fbff;
}

.target-name {
  font-weight: 900;
  color: #111827;
}

.target-role {
  color: #64748b;
  font-size: 12px;
}

.hint {
  margin-top: 10px;
  font-size: 12px;
  color: #64748b;
}

.textarea {
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 14px;
  outline: none;
  resize: vertical;
  background: #fff;
}

.textarea:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.15);
}

.compose-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
}

.counter {
  margin-right: auto;
  color: #64748b;
  font-size: 12px;
}
.counter.warn {
  color: #dc2626;
  font-weight: 900;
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

/* 下部：留言列表 */
.subcard {
  border: 1px solid #eef0f3;
  border-radius: 10px;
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

.sub-bd {
  padding: 12px;
}

.msg-list {
  display: grid;
  gap: 12px;
}

.msg-card {
  display: grid;
  grid-template-columns: 58px 1fr;
  gap: 12px;
  padding: 12px;
  border: 1px solid #eef2f7;
  border-radius: 12px;
  background: #ffffff;
}

.avatar {
  width: 58px;
  height: 58px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-ph {
  font-size: 12px;
  color: #64748b;
  font-weight: 900;
}

.msg-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.msg-to {
  display: flex;
  gap: 8px;
  align-items: baseline;
}

.to-label {
  color: #1d4ed8;
  font-weight: 900;
}

.to-name {
  color: #111827;
  font-weight: 900;
}

.msg-actions {
  display: flex;
  gap: 10px;
}

.link {
  border: none;
  background: transparent;
  cursor: pointer;
  color: #1d4ed8;
  font-weight: 900;
  padding: 0;
}
.link.danger {
  color: #dc2626;
}

.msg-content {
  margin-top: 8px;
  color: #111827;
  font-size: 14px;
  line-height: 1.7;
  white-space: pre-wrap;
}

.msg-meta {
  margin-top: 8px;
  color: #94a3b8;
  font-size: 12px;
}

.reply-box {
  margin-top: 10px;
  display: flex;
  gap: 8px;
  align-items: center;
}

.ctl {
  flex: 1;
  height: 34px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0 10px;
  outline: none;
}

.btn-small {
  height: 34px;
  padding: 0 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  font-weight: 900;
  cursor: pointer;
}
.btn-small.primary {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

.empty {
  text-align: center;
  padding: 18px 0;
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
  text-decoration: none;
  cursor: pointer;
}

/* 响应式 */
@media (max-width: 980px) {
  .compose {
    grid-template-columns: 1fr;
  }
}
</style>