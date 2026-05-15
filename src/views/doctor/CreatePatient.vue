<template>
  <div class="page">
    <section class="card">
      <div class="card-title">
        <div class="title-left">创建病人</div>
        <div class="title-right">
          <span class="tip"><span class="req">*</span> 为必填项</span>
        </div>
      </div>

      <div class="card-body">
        <!-- 表单：两列 -->
        <div class="form-grid">
          <!-- 用户类型（固定：病人） -->
          <div class="field span-2">
            <div class="label">用户类型：</div>
            <div class="control">
              <span class="tag">病人</span>
            </div>
          </div>

          <div class="field">
            <div class="label"><span class="req">*</span>用户名：</div>
            <div class="control">
              <input class="input" v-model.trim="form.username" placeholder="6-16位字母或数字" />
              <div class="help">长度为6到16个字母或者数字组成</div>
            </div>
          </div>

          <div class="field">
            <div class="label"><span class="req">*</span>登录密码：</div>
            <div class="control">
              <input class="input" type="password" v-model.trim="form.password" placeholder="6-16位字母数字，区分大小写" />
              <div class="help">长度为6到16个字母和数字组成，区分大小写</div>
            </div>
          </div>

          <div class="field">
            <div class="label"><span class="req">*</span>确认密码：</div>
            <div class="control">
              <input class="input" type="password" v-model.trim="form.password2" placeholder="请再次输入密码" />
              <div class="help">请再次输入密码</div>
            </div>
          </div>

          <div class="field">
            <div class="label"><span class="req">*</span>真实姓名：</div>
            <div class="control">
              <input class="input" v-model.trim="form.realName" placeholder="请输入真实姓名" />
              <div class="help">请填写身份证对应姓名</div>
            </div>
          </div>

          <div class="field span-2">
            <div class="label"><span class="req">*</span>身份信息：</div>
            <div class="control">
              <input class="input" v-model.trim="form.idCard" placeholder="请输入身份证号" />
              <div class="help">请输入您的身份证号</div>
            </div>
          </div>

          <div class="field">
            <div class="label"><span class="req">*</span>手机号码：</div>
            <div class="control">
              <input class="input" v-model.trim="form.mobile" placeholder="请输入手机号" />
            </div>
          </div>

          <div class="field">
            <div class="label"><span class="req">*</span>所属医院：</div>
            <div class="control">
              <!-- 旧系统里这个像是固定文本/默认值，这里保留为可编辑输入（你也可以改 disabled） -->
              <input class="input" v-model.trim="form.hospital" placeholder="例如：西安高新医院" />
            </div>
          </div>

          <div class="field">
            <div class="label"><span class="req">*</span>所属科室：</div>
            <div class="control">
              <select class="input" v-model="form.department">
                <option value="">请选择</option>
                <option value="康复科">康复科</option>
                <option value="神经内科">神经内科</option>
                <option value="骨科">骨科</option>
              </select>
            </div>
          </div>

          <div class="field">
            <div class="label">所属社区：</div>
            <div class="control">
              <select class="input" v-model="form.community">
                <option value="">请选择</option>
                <option value="默认社区">默认社区</option>
                <option value="高新区社区">高新区社区</option>
              </select>
            </div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="actions">
          <button class="btn btn-primary" @click="submit">提交</button>
          <button class="btn btn-ghost" @click="cancel">取消</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const form = reactive({
  username: "",
  password: "",
  password2: "",
  realName: "",
  idCard: "",
  mobile: "",
  hospital: "西安高新医院",
  department: "康复科",
  community: "默认社区",
});

function submit() {
  // TODO: 你接 PHP 接口时，把这里换成 axios/fetch 提交
  // 这里先做最小校验，避免误提交
  if (!form.username || form.username.length < 6 || form.username.length > 16) {
    alert("用户名长度需为 6-16 位");
    return;
  }
  if (!form.password || form.password.length < 6 || form.password.length > 16) {
    alert("密码长度需为 6-16 位");
    return;
  }
  if (form.password !== form.password2) {
    alert("两次密码不一致");
    return;
  }
  if (!form.realName) {
    alert("请填写真实姓名");
    return;
  }
  if (!form.idCard) {
    alert("请填写身份证号");
    return;
  }
  if (!form.mobile) {
    alert("请填写手机号");
    return;
  }
  if (!form.hospital) {
    alert("请填写所属医院");
    return;
  }
  if (!form.department) {
    alert("请选择所属科室");
    return;
  }

  alert("提交成功（占位）");
  // 成功后回到病人列表
  router.push("/app/doctor/patients");
}

function cancel() {
  router.back();
}
</script>

<style scoped>
/* 页面背景沿用医生端 */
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
  gap: 12px;
}

.title-left {
  font-weight: 900;
  color: #0b4f8a;
  font-size: 18px;
}

.title-right .tip {
  font-size: 13px;
  color: #6b7280;
  font-weight: 700;
}

.card-body {
  padding: 16px;
}

/* 表单两列：更现代更紧凑 */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px 16px;
  align-items: start;
}

.field {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 10px;
  align-items: start;
}

.span-2 {
  grid-column: span 2;
}

.label {
  font-weight: 900;
  color: #111827;
  white-space: nowrap;
  padding-top: 8px;
}

.req {
  color: #ef4444;
  margin-right: 4px;
}

/* 输入框：医生端同款 */
.input {
  width: 100%;
  height: 40px;
  border: 1px solid #cfd6df;
  border-radius: 8px;
  padding: 0 12px;
  outline: none;
  box-sizing: border-box;
  background: #fff;
}

.input:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.15);
}

.help {
  margin-top: 6px;
  font-size: 12px;
  color: #6b7280;
}

.tag {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(64, 158, 255, 0.12);
  color: #0b4f8a;
  font-weight: 900;
}

/* 按钮 */
.actions {
  margin-top: 18px;
  display: flex;
  justify-content: center;
  gap: 14px;
}

.btn {
  height: 40px;
  padding: 0 22px;
  border-radius: 10px;
  border: 1px solid transparent;
  cursor: pointer;
  font-weight: 900;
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

/* 小屏适配 */
@media (max-width: 980px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  .span-2 {
    grid-column: span 1;
  }
  .field {
    grid-template-columns: 110px 1fr;
  }
}
</style>