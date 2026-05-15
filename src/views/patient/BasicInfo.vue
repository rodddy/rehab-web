<template>
  <div class="wrap">
    <!-- 基本资料 -->
    <section class="card">
      <div class="card-hd">
        <div class="card-title">基本资料</div>
        <div class="card-actions">
          <button class="btn" @click="resetAll">重置</button>
          <button class="btn btn-primary" @click="saveAll">保存</button>
        </div>
      </div>

      <div class="card-bd">
        <div class="top-flex">
          <div class="avatar-col">
            <div class="avatar-panel">
              <div class="avatar-title">头像</div>

              <div class="avatar-box" @click="triggerAvatar">
                <img v-if="avatarPreview" :src="avatarPreview" class="avatar-img" alt="avatar" />
                <div v-else class="avatar-placeholder">
                  <div class="silhouette"></div>
                  <div class="avatar-text">上传头像</div>
                </div>
              </div>

              <div class="avatar-hint">点击上传（先预览，后续接接口）</div>

              <input
                  ref="avatarInput"
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="onAvatarChange"
              />
            </div>
          </div>

          <div class="form-col">
            <div class="grid-2">
              <Field label="ID">
                <input class="ctl" v-model.trim="base.id" />
              </Field>

              <Field label="用户名">
                <input class="ctl" v-model.trim="base.username" />
              </Field>

              <Field label="全名">
                <input class="ctl" v-model.trim="base.fullName" />
              </Field>

              <Field label="用户类型">
                <input class="ctl" v-model.trim="base.userType" />
              </Field>

              <Field label="性别">
                <select class="ctl" v-model="base.gender">
                  <option value="">请选择</option>
                  <option value="男">男</option>
                  <option value="女">女</option>
                </select>
              </Field>

              <Field label="民族">
                <input class="ctl" v-model.trim="base.nation" />
              </Field>

              <Field label="婚姻">
                <input class="ctl" v-model.trim="base.marriage" />
              </Field>

              <Field label="籍贯">
                <input class="ctl" v-model.trim="base.nativePlace" />
              </Field>

              <Field label="文化程度">
                <input class="ctl" v-model.trim="base.education" />
              </Field>

              <Field label="职业">
                <input class="ctl" v-model.trim="base.occupation" />
              </Field>

              <Field label="工作单位" :span="2">
                <input class="ctl" v-model.trim="base.workUnit" />
              </Field>

              <Field label="出生日期">
                <input class="ctl" type="date" v-model="base.birthday" />
              </Field>

              <Field label="年龄">
                <input class="ctl" v-model.trim="base.age" />
              </Field>

              <Field label="地址" :span="2">
                <input class="ctl" v-model.trim="base.address" />
              </Field>

              <Field label="所属医院" :span="2">
                <input class="ctl" v-model.trim="base.hospital" />
              </Field>

              <Field label="所属科室">
                <input class="ctl" v-model.trim="base.department" />
              </Field>

              <Field label="所属社区">
                <input class="ctl" v-model.trim="base.community" />
              </Field>

              <Field label="邮箱" :span="2">
                <input class="ctl" v-model.trim="base.email" />
              </Field>

              <Field label="移动电话">
                <input class="ctl" v-model.trim="base.mobile" />
              </Field>

              <Field label="登记日期">
                <input class="ctl" type="date" v-model="base.registerDate" />
              </Field>

              <Field label="最近登录" :span="2">
                <input class="ctl" v-model.trim="base.lastLogin" />
              </Field>
            </div>
          </div>
        
      </div>
      </div>
    </section>

    <!-- 病人信息 -->
    <section class="card">
      <div class="card-hd">
        <div class="card-title">病人信息</div>
      </div>

      <div class="card-bd">
        <div class="grid-2">
          <Field label="病人ID">
            <input class="ctl" v-model.trim="patient.patientId" />
          </Field>

          <Field label="病人类型">
            <input class="ctl" v-model.trim="patient.patientType" />
          </Field>

          <Field label="权限">
            <input class="ctl" v-model.trim="patient.permission" />
          </Field>

          <Field label="诊断年份">
            <input class="ctl" v-model.trim="patient.diagnosisYear" />
          </Field>

          <Field label="现病史" :span="2">
            <input class="ctl" v-model.trim="patient.currentHistory" />
          </Field>

          <Field label="既往史" :span="2">
            <input class="ctl" v-model.trim="patient.pastHistory" />
          </Field>

          <Field label="个人史" :span="2">
            <input class="ctl" v-model.trim="patient.personalHistory" />
          </Field>

          <Field label="婚育史" :span="2">
            <input class="ctl" v-model.trim="patient.marriageFertility" />
          </Field>

          <Field label="家族史" :span="2">
            <input class="ctl" v-model.trim="patient.familyHistory" />
          </Field>

          <Field label="医生" :span="2">
            <input class="ctl" v-model.trim="patient.doctor" />
          </Field>
        </div>
      </div>
    </section>

    <!-- 康复评定与诊断 -->
    <section class="card">
      <div class="card-hd">
        <div class="card-title">康复评定与诊断</div>
      </div>

      <div class="card-bd">
        <div class="grid-2">
          <Field label="康复评定" :span="2">
            <input class="ctl" v-model.trim="rehab.assessment" />
          </Field>

          <Field label="辅助诊断" :span="2">
            <input class="ctl" v-model.trim="rehab.assistDiagnosis" />
          </Field>

          <Field label="临床诊断" :span="2">
            <input class="ctl" v-model.trim="rehab.clinicalDiagnosis" />
          </Field>

          <Field label="康复诊断" :span="2">
            <input class="ctl" v-model.trim="rehab.rehabDiagnosis" />
          </Field>
        </div>
      </div>
    </section>

    <!-- 康复目标与计划 -->
    <section class="card">
      <div class="card-hd">
        <div class="card-title">康复目标与计划</div>
      </div>

      <div class="card-bd">
        <div class="grid-2">
          <Field label="康复目标" :span="2">
            <input class="ctl" v-model.trim="goal.goal" />
          </Field>

          <Field label="康复计划" :span="2">
            <input class="ctl" v-model.trim="goal.plan" />
          </Field>
        </div>

        <div class="back">
          <a href="javascript:void(0)" @click="goBack">&lt;&lt;返回上一步</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { defineComponent, h, reactive, ref, onMounted } from "vue";
import { useRouter } from "vue-router";

/** 字段组件：label + slot，支持跨2列 */
const Field = defineComponent({
  name: "Field",
  props: {
    label: { type: String, required: true },
    span: { type: Number, default: 1 }, // 1=占1格，2=占满一行（两格）
  },
  setup(props, { slots }) {
    return () =>
        h(
            "div",
            { class: ["cell", props.span === 2 ? "span-2" : ""] },
            [
              h("div", { class: "lbl" }, props.label + "："),
              h("div", { class: "ctl-wrap" }, slots.default ? slots.default() : ""),
            ]
        );
  },
});

const router = useRouter();

/** ✅ 从登录返回里绑定病人端基本信息（不改后端，仅前端读取 Session Storage） */
function safeParse(raw) {
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

// 地址解码：你的 Address 看起来是「base64(百分号编码的 GBK 字节串)」
function decodeAddress(val) {
  if (!val) return "";
  // 1) 先尝试 base64 -> "%BD%F5..." -> GBK
  try {
    const b64 = String(val).replace(/\s+/g, "");
    const pad = "=".repeat((4 - (b64.length % 4)) % 4);
    const percentStr = atob(b64 + pad); // ASCII，例如 "%BD%F5..."
    if (percentStr.includes("%")) {
      const cleaned = percentStr.endsWith("%") ? percentStr.slice(0, -1) : percentStr;
      const parts = cleaned.split("%").filter(Boolean);
      const bytes = [];
      for (const part of parts) {
        const h = part.slice(0, 2);
        if (/^[0-9a-fA-F]{2}$/.test(h)) bytes.push(parseInt(h, 16));
      }
      if (bytes.length) {
        const dec = new TextDecoder("gbk");
        return dec.decode(new Uint8Array(bytes));
      }
    }
  } catch (e) {
    // ignore
  }
  // 2) 再尝试常规 URL 解码（如果后端换了编码方式也能兜底）
  try { return decodeURIComponent(String(val)); } catch { return String(val); }
}

onMounted(() => {
  const raw =
    sessionStorage.getItem("loginResult") ||
    sessionStorage.getItem("result") ||
    localStorage.getItem("loginResult") ||
    localStorage.getItem("result");

  const o = safeParse(raw);

  // 只在病人端（type=4）绑定；如果你想医生端也复用，可放宽判断
  if (!o || String(o.type ?? "") !== "4") return;

  // ✅ 只绑定你后端返回里“确实存在”的字段，其他默认值不动
  if (o.PatientId) {
    base.id = String(o.PatientId);
    patient.patientId = String(o.PatientId);
  }
  if (o.PatientName) base.fullName = String(o.PatientName);

  if (o.Gender) base.gender = o.Gender === "M" ? "男" : o.Gender === "F" ? "女" : String(o.Gender);

  if (o.BirthDate) base.birthday = String(o.BirthDate);
  if (o.MobilePhone) base.mobile = String(o.MobilePhone);

  // Hospital / Community 在你返回里是代码（例如 "401"/"0"），先原样绑定
  if (o.Hospital !== undefined) base.hospital = String(o.Hospital);
  if (o.Community !== undefined) base.community = String(o.Community);

  // Diagnosis / Assessment
  if (o.Diagnosis) {
    patient.currentHistory = String(o.Diagnosis);
    // 你页面里“患者类型”现在写死了，也可以按需要改：
    // patient.patientType = String(o.Diagnosis);
  }
  if (o.Assessment) rehab.assessment = String(o.Assessment);

  // Address 解码
  if (o.Address) base.address = decodeAddress(o.Address);

  // ✅ 把“重置”的默认快照更新成最新绑定后的数据（你说底部有默认值可参考）
  snap = JSON.stringify({ base, patient, rehab, goal });
});

/** 数据：后续接接口时 Object.assign(...) 即可 */
const base = reactive({
  id: "1587877608",
  username: "KMDTEST",
  fullName: "患者测试账号",
  userType: "病人(中级用户)",
  gender: "男",
  nation: "汉族",
  marriage: "未婚",
  nativePlace: "陕西省西安市",
  education: "本科",
  occupation: "",
  workUnit: "西安力邦康迈德医疗科技有限公司",
  birthday: "1966-08-11",
  age: "59",
  address: "******",
  hospital: "西安高新医院",
  department: "康复科",
  community: "Array",
  email: "tzx1338@163.com",
  mobile: "******",
  registerDate: "2024-08-21",
  lastLogin: "26年01月22日 11:05",
});

const patient = reactive({
  patientId: "1587877608",
  patientType: "脑卒中（脑卒中病人）",
  permission: "中级用户",
  currentHistory: "脑卒中",
  pastHistory: "无",
  personalHistory: "无",
  marriageFertility: "",
  familyHistory: "无",
  diagnosisYear: "2025",
  doctor: "生产测试医生(西安高新医院,康复科);",
});

const rehab = reactive({
  assessment: "Fugl-Meyer上肢评分 66 分，下肢评分 33 分，总体评分 99 分。",
  assistDiagnosis: "无",
  clinicalDiagnosis: "无",
  rehabDiagnosis: "无",
});

const goal = reactive({
  goal: "评定总分不低于90分。",
  plan: "每日按处方训练30分钟，持续一周。",
});

let snap = JSON.stringify({ base, patient, rehab, goal });

function resetAll() {
  const obj = JSON.parse(snap);
  Object.assign(base, obj.base);
  Object.assign(patient, obj.patient);
  Object.assign(rehab, obj.rehab);
  Object.assign(goal, obj.goal);
}

function saveAll() {
  snap = JSON.stringify({ base, patient, rehab, goal });
  alert("保存成功（前端示例，后续接 PHP 接口）");
}

/** 头像上传 */
const avatarInput = ref(null);
const avatarPreview = ref("");

function triggerAvatar() {
  avatarInput.value?.click();
}
function onAvatarChange(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  avatarPreview.value = URL.createObjectURL(file);
  // TODO: 后续接 PHP 上传接口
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

/* ===== 统一成医生端风格：卡片/标题条/按钮/输入框/头像 ===== */

.card {
  background: #ffffff;
  border: 1px solid #d6e6f5;
  border-radius: 12px;
  margin-bottom: 18px;
  overflow: hidden;
}

/* 标题条：与医生端 DoctorProfile 一致（你病人端原来就是这套） */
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

.card-actions {
  display: flex;
  gap: 12px;
}

/* 按钮：医生端大小 */
.btn {
  height: 40px;
  padding: 0 18px;
  border: 1px solid #cfd6df;
  border-radius: 10px;
  background: #fff;
  font-weight: 800;
  cursor: pointer;
}

.btn-primary {
  background: #409eff;
  border-color: #409eff;
  color: #fff;
}

.card-bd {
  padding: 16px;
}

/* 左右布局 */
.top-flex {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

/* 表单列 */
.form-col {
  flex: 1;
  min-width: 0;
}

/* 头像列：对齐医生端右侧卡片宽度 */
.avatar-col {
  flex: 0 0 210px;
  width: 240px;
  max-width: 240px;
  box-sizing: border-box;
  position: static !important;
  float: none !important;
}

/* 表单网格：医生端的间距/密度 */
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 16px;
}

/* 单元格 */
.cell {
  display: grid;
  grid-template-columns: 110px 1fr;
  column-gap: 10px;
  align-items: center;
}

.span-2 {
  grid-column: 1 / -1;
}

.lbl {
  color: #111827;
  font-weight: 800;
  white-space: nowrap;
}

.ctl-wrap {
  min-width: 0;
}

/* 输入控件：改成医生端 input 风格 */
.ctl {
  width: 100%;
  height: 40px;
  border: 1px solid #cfd6df;
  border-radius: 8px;
  padding: 0 12px;
  font-size: 14px;
  background: #fff;
  outline: none;
  box-sizing: border-box;
}

.ctl:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 3px rgba(64, 158, 255, 0.15);
}

.ctl:disabled {
  background: #f5f6f8;
  color: #6b7280;
}

/* 头像：改成医生端 avatar-card 风格 */
.avatar-panel {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 14px;
  background: #fafafa;
  box-sizing: border-box;
}

.avatar-title {
  font-weight: 900;
  font-size: 18px;
  color: #111827;
  margin-bottom: 10px;
}

.avatar-box {
  width: 100%;
  height: 220px;
  border: 2px dashed #c9d7e6;
  border-radius: 12px;
  background: #f8fbff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  text-align: center;
  color: #6b7280;
  font-weight: 800;
  display: grid;
  place-items: center;
}

.silhouette {
  width: 72px;
  height: 72px;
  border-radius: 999px;
  background: #d1d5db;
  margin: 0 auto 10px;
  position: relative;
}
.silhouette::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -22px;
  width: 90px;
  height: 45px;
  transform: translateX(-50%);
  border-radius: 120px 120px 20px 20px;
  background: #d1d5db;
}

.avatar-text {
  font-size: 14px;
  color: #6b7280;
}

.avatar-hint {
  margin-top: 10px;
  font-size: 13px;
  color: #6b7280;
  text-align: center;
}

.hidden {
  display: none;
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

/* 响应式 */
@media (max-width: 1100px) {
  .top-flex {
    flex-direction: column;
  }
  .avatar-col {
    width: 320px;
    max-width: 100%;
  }
}

@media (max-width: 640px) {
  .grid-2 {
    grid-template-columns: 1fr;
  }
  .cell {
    grid-template-columns: 110px 1fr;
  }
}
</style>