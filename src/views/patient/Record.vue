<template>
  <div class="wrap">
    <!-- 康复健康档案 -->
    <section class="card">
      <div class="card-hd">
        <div class="card-title">康复健康档案</div>
        <div class="card-actions">
          <button class="btn" @click="resetAll">重置</button>
          <button class="btn btn-primary" @click="saveAll">保存</button>
        </div>
      </div>

      <div class="card-bd">
        <!-- 1) 病人信息 -->
        <div class="subcard">
          <div class="sub-hd">病人信息</div>
          <div class="sub-bd">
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
        </div>

        <!-- 2) 康复评定与诊断 -->
        <div class="subcard">
          <div class="sub-hd">康复评定与诊断</div>
          <div class="sub-bd">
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
        </div>

        <!-- 3) 康复目标与计划 -->
        <div class="subcard">
          <div class="sub-hd">康复目标与计划</div>
          <div class="sub-bd">
            <div class="grid-2">
              <Field label="康复目标" :span="2">
                <input class="ctl" v-model.trim="goal.goal" />
              </Field>

              <Field label="康复计划" :span="2">
                <input class="ctl" v-model.trim="goal.plan" />
              </Field>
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
import { defineComponent, h, reactive, onMounted } from "vue";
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

/** 这三块就是你截图里的内容，后续接接口时 Object.assign(...) 覆盖即可 */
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

/** ✅ 病人端：直接用登录返回绑定字段（不走保存、不改后端） */
function safeParse(raw) {
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}
function readLoginPayload() {
  const raw =
    sessionStorage.getItem("loginResult") ||
    sessionStorage.getItem("result") ||
    localStorage.getItem("loginResult") ||
    localStorage.getItem("result");
  return safeParse(raw);
}
function applyLoginBinding() {
  const obj = readLoginPayload();
  if (!obj || String(obj.type ?? "") !== "4") return;

  // 只绑定后端已返回的字段，其他保持你原默认/可编辑值不动
  if (obj.PatientId) patient.patientId = String(obj.PatientId);
  if (obj.Diagnosis) {
    patient.currentHistory = String(obj.Diagnosis);
    // 旧系统常用展示：诊断 + 病人类型描述
    patient.patientType = `${obj.Diagnosis}（${obj.Diagnosis}病人）`;
  }
  if (obj.Assessment) rehab.assessment = String(obj.Assessment);
}

onMounted(() => {
  applyLoginBinding();
  // 让“重置”回到绑定后的数据（你说最下面有默认值可参考）
  snap = JSON.stringify({ patient, rehab, goal });
});


let snap = JSON.stringify({ patient, rehab, goal });

function resetAll() {
  const obj = JSON.parse(snap);
  Object.assign(patient, obj.patient);
  Object.assign(rehab, obj.rehab);
  Object.assign(goal, obj.goal);
}

function saveAll() {
  snap = JSON.stringify({ patient, rehab, goal });
  alert("保存成功（前端示例，后续接 PHP 接口）");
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
  background: #ffffff;
  border: 1px solid #d6e6f5;
  border-radius: 12px;
  margin-bottom: 18px;
  overflow: hidden;
}

/* 标题条：淡蓝 */
.card-hd {
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f4fbff;
  border-bottom: 1px solid #b6dcff;
}

.card-title {
  font-size: 18px;
  font-weight: 900;
  color: #0b4f8a;
}

.card-actions {
  display: flex;
  gap: 10px;
}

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
  padding: 14px 16px 16px;
}

/* 子卡片（对应截图里的三块表） */
.subcard {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #fff;
  margin-bottom: 14px;
  overflow: hidden;
}

.sub-hd {
  padding: 12px 14px;
  background: #f4fbff;
  border-bottom: 1px solid #dbeeff;
  font-weight: 900;
  color: #0b4f8a;
}

.sub-bd {
  padding: 14px 12px;
}

/* 一行两个框 + 舒适间距 */
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 18px;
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
  text-align: right;
}

.ctl-wrap {
  min-width: 0;
}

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
@media (max-width: 640px) {
  .grid-2 {
    grid-template-columns: 1fr;
  }
  .cell {
    grid-template-columns: 108px 1fr;
  }
}


.ctl:disabled {
  background: #f5f6f8;
  color: #6b7280;
}


textarea.ctl {
  height: auto;
  min-height: 92px;
  padding: 10px 12px;
  line-height: 1.4;
  resize: vertical;
}

</style>
