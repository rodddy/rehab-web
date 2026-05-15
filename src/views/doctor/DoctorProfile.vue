<template>
  <div class="page">
    <!-- 顶部操作条（跟病人端一致：右上角按钮） -->
    <div class="page-actions">
      <button class="btn btn-ghost" @click="reset">重置</button>
      <button class="btn btn-primary" @click="save">保存</button>
    </div>

    <!-- 医生信息 -->
    <section class="card">
      <div class="card-title">医生信息</div>

      <div class="grid-with-avatar">
        <!-- 左侧表单：两列 -->
        <div class="form-grid">
          <div class="field">
            <div class="label">ID：</div>
            <div class="control">
              <input class="input" v-model="form.id" disabled />
            </div>
          </div>

          <div class="field">
            <div class="label">用户名：</div>
            <div class="control">
              <input class="input" v-model="form.username" />
            </div>
          </div>

          <div class="field">
            <div class="label">姓名：</div>
            <div class="control">
              <input class="input" v-model="form.name" />
            </div>
          </div>

          <div class="field">
            <div class="label">用户类型：</div>
            <div class="control">
              <input class="input" v-model="form.userType" disabled />
            </div>
          </div>

          <div class="field">
            <div class="label">性别：</div>
            <div class="control">
              <select class="input" v-model="form.gender">
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>
          </div>

          <div class="field">
            <div class="label">民族：</div>
            <div class="control">
              <input class="input" v-model="form.nation" />
            </div>
          </div>

          <div class="field">
            <div class="label">婚姻：</div>
            <div class="control">
              <select class="input" v-model="form.marriage">
                <option value="未婚">未婚</option>
                <option value="已婚">已婚</option>
                <option value="离异">离异</option>
              </select>
            </div>
          </div>

          <div class="field">
            <div class="label">籍贯：</div>
            <div class="control">
              <input class="input" v-model="form.nativePlace" />
            </div>
          </div>

          <div class="field">
            <div class="label">出生日期：</div>
            <div class="control">
              <input class="input" type="date" v-model="form.birthday" />
            </div>
          </div>

          <div class="field">
            <div class="label">年龄：</div>
            <div class="control">
              <input class="input" v-model="form.age" />
            </div>
          </div>

          <div class="field">
            <div class="label">地址：</div>
            <div class="control">
              <input class="input" v-model="form.address" />
            </div>
          </div>

          <div class="field">
            <div class="label">所属医院：</div>
            <div class="control">
              <input class="input" v-model="form.hospital" />
            </div>
          </div>

          <div class="field">
            <div class="label">所属科室：</div>
            <div class="control">
              <input class="input" v-model="form.department" />
            </div>
          </div>

          <div class="field">
            <div class="label">所属社区：</div>
            <div class="control">
              <input class="input" v-model="form.community" />
            </div>
          </div>

          <div class="field">
            <div class="label">邮箱：</div>
            <div class="control">
              <input class="input" v-model="form.email" />
            </div>
          </div>

          <div class="field">
            <div class="label">移动电话：</div>
            <div class="control">
              <input class="input" v-model="form.mobile" />
            </div>
          </div>

          <div class="field">
            <div class="label">登记日期：</div>
            <div class="control">
              <input class="input" v-model="form.registerTime" disabled />
            </div>
          </div>

          <div class="field">
            <div class="label">最近登录：</div>
            <div class="control">
              <input class="input" v-model="form.lastLogin" disabled />
            </div>
          </div>
        </div>

        <!-- 右侧头像上传：小号，不遮挡 -->
        <div class="avatar-card">
          <div class="avatar-title">头像</div>

          <label class="avatar-box">
            <input class="file" type="file" accept="image/*" @change="onPickAvatar" />
            <div v-if="!avatarPreview" class="avatar-placeholder">
              <div class="ph-icon"></div>
              <div class="ph-text">点击上传</div>
            </div>
            <img v-else class="avatar-img" :src="avatarPreview" alt="avatar" />
          </label>

          <div class="avatar-tip">点击上传（先预览，后续接接口）</div>

          <button class="btn btn-ghost btn-edit" @click="edit">编辑</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";

const form = reactive({
  id: "1724047356",
  username: "kmd123",
  name: "生产测试医生",
  userType: "医生",
  gender: "男",
  nation: "汉",
  marriage: "未婚",
  nativePlace: "浙江省嘉兴市",
  birthday: "2024-08-16",
  age: "1",
  address: "******",
  hospital: "西安高新医院",
  department: "康复科",
  community: "Array",
  email: "tzx1000@163.com",
  mobile: "******",
  registerTime: "2024-08-19 14:02:36",
  lastLogin: "26年01月26日 09:32",
});

const avatarPreview = ref("");

function onPickAvatar(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  avatarPreview.value = URL.createObjectURL(file);
}

function save() {
  // TODO: 接口保存
  console.log("save", JSON.parse(JSON.stringify(form)));
  alert("已保存（占位）");
}

function reset() {
  // TODO: 从接口重新拉取
  alert("已重置（占位）");
}

function edit() {
  alert("编辑（占位）");
}
</script>

<style scoped>
/* 整页背景跟病人端一致：淡灰 */
.page {
  min-height: calc(100vh - 56px);
}

/* 右上角按钮条 */
.page-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-bottom: 14px;
}

/* 卡片 */
.card {
  background: #ffffff;
  border: 1px solid #d6e6f5;
  border-radius: 12px;
  overflow: hidden;
}

/* ✅ 标题条：对齐病人端 BasicInfo.vue 的 .card-hd + .card-title */
.card-title {
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  background: #eaf6ff;
  border-bottom: 1px solid #b6dcff;

  font-size: 18px;
  font-weight: 800;
  color: #0b4f8a;
}

/* 左表单 + 右头像 */
.grid-with-avatar {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 16px;
  padding: 16px;
}

/* 两列表单：不拥挤 */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 16px;
  align-content: start;
}

/* 单个字段：label + input */
.field {
  display: grid;
  grid-template-columns: 110px 1fr;
  align-items: center;
  gap: 10px;
}

.label {
  font-weight: 800;
  color: #111827;
  white-space: nowrap;
}

.control {
  width: 100%;
}

.input {
  width: 100%;
  height: 40px;
  border: 1px solid #cfd6df;
  border-radius: 8px;
  padding: 0 12px;
  outline: none;
  background: #fff;
  box-sizing: border-box;
}

.input:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.15);
}

.input:disabled {
  background: #f5f6f8;
  color: #6b7280;
}

/* 头像卡片：固定宽，内容不超出，不遮挡 */
.avatar-card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 14px;
  background: #fafafa;
  height: fit-content;
}

.avatar-title {
  font-weight: 900;
  font-size: 18px;
  margin-bottom: 10px;
}

.avatar-box {
  display: block;
  width: 100%;
  height: 220px;
  border: 2px dashed #c9d7e6;
  border-radius: 12px;
  background: #f8fbff;
  cursor: pointer;
  overflow: hidden;
}

.file {
  display: none;
}

.avatar-placeholder {
  height: 100%;
  display: grid;
  place-items: center;
  color: #6b7280;
}

.ph-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #d1d5db;
  margin-bottom: 10px;
}

.ph-text {
  font-weight: 800;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-tip {
  margin-top: 10px;
  font-size: 13px;
  color: #6b7280;
  text-align: center;
}

/* 按钮 */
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

.btn-ghost {
  background: #fff;
  border-color: #cfd6df;
  color: #111827;
}

.btn-edit {
  width: 100%;
  margin-top: 12px;
}

/* 响应式：小屏变单列 */
@media (max-width: 980px) {
  .grid-with-avatar {
    grid-template-columns: 1fr;
  }
  .form-grid {
    grid-template-columns: 1fr;
  }
  .field {
    grid-template-columns: 100px 1fr;
  }
}
</style>