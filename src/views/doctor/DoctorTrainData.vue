<template>
  <div class="wrap">
    <!-- 卡片：标题 + 搜索（新风格） -->
    <section class="card">
      <div class="card-head">
        <div class="card-title">
          选择您的病人并查看该病人 <span class="accent">康复数据</span>
        </div>

        <div class="tools">
          <input
              v-model.trim="keyword"
              class="input"
              placeholder="填入您想搜索姓名或ID"
              @keyup.enter="onSearch"
          />
          <button class="btn btn-primary" @click="onSearch">搜索</button>
        </div>
      </div>

      <!-- 表格（新风格，但列/字段=旧截图） -->
      <div class="table-box">
        <table class="table">
          <!-- ✅ 列宽比例：按你 PatientList.vue 那种“头像列窄、姓名列适中、类型/日期列偏宽” -->
          <colgroup>
            <col style="width: 150px" />
            <col style="width: 130px" />
            <col style="width: 220px" />
            <col style="width: 170px" />
            <col style="width: 220px" />
            <col style="width: 120px" />
          </colgroup>

          <thead>
          <tr>
            <th>成员ID</th>
            <th>姓名</th>
            <th>用户类型</th>
            <th>出生日期</th>
            <th>注册日期</th>
            <th class="th-center">头像照</th>
          </tr>
          </thead>

          <tbody>
          <tr v-for="p in paged" :key="p.id">
            <td class="td-strong">{{ p.id }}</td>

            <td>
              <a class="link" href="javascript:void(0)" @click="selectPatient(p)">
                {{ p.name }}
              </a>
            </td>

            <td>{{ p.userType }}</td>
            <td>{{ p.birth }}</td>

            <td>
              <div class="stack">
                <div>{{ p.registerDate }}</div>
                <div v-if="p.registerTime">{{ p.registerTime }}</div>
              </div>
            </td>
            <td class="td-center">
              <!-- ✅ 头像严格居中（你之前一直在卡这个点） -->
              <div class="avatar-center">
                <div class="avatar-uploader" @click="onAvatarClick(p)">上传头像</div>
              </div>
            </td>

          </tr>

          <tr v-if="paged.length === 0">
            <td class="empty" colspan="6">暂无数据</td>
          </tr>
          </tbody>
        </table>
      </div>

      <!-- 分页（新风格） -->
      <div class="footer">
        <div class="pager">
          <button class="btn" :disabled="page === 1" @click="page = 1">首页</button>
          <button class="btn" :disabled="page === 1" @click="page--">上一页</button>

          <span class="pager-info">{{ page }} / {{ totalPages }}</span>

          <button class="btn" :disabled="page === totalPages" @click="page++">下一页</button>
          <button class="btn" :disabled="page === totalPages" @click="page = totalPages">尾页</button>

          <span class="pager-total">共 {{ filtered.length }} 条</span>
        </div>

        <a class="back" href="javascript:void(0)" @click="router.back()">&lt;&lt; 返回上一步</a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const keyword = ref("");
const page = ref(1);
const pageSize = ref(10);

const list = ref([]);

/** ✅ 先 mock：后面接 PHP 接口时只换这里 */
function fetchList() {
  list.value = [
    {
      id: "1587877608",
      name: "患者测试账号",
      userType: "病人(中级用户)",
      birth: "1966-08-11",
      registerDate: "2024-08-21",
      registerTime: "",
    },
    {
      id: "1734149694",
      name: "陶柳",
      userType: "病人(中级用户)",
      birth: "1991-05-05",
      registerDate: "2024-12-14",
      registerTime: "12:14:54",
    },
    {
      id: "1721793117",
      name: "张艳妮",
      userType: "病人(中级用户)",
      birth: "1986-07-24",
      registerDate: "2024-07-24",
      registerTime: "11:51:57",
    },
    {
      id: "1735871962",
      name: "生产测试患者02",
      userType: "病人(中级用户)",
      birth: "1994-01-03",
      registerDate: "2025-01-03",
      registerTime: "10:39:22",
    },
    {
      id: "1724295579",
      name: "杨光",
      userType: "病人(中级用户)",
      birth: "1987-01-10",
      registerDate: "2024-08-22",
      registerTime: "10:59:39",
    },
    {
      id: "1724046966",
      name: "郑婷",
      userType: "病人(中级用户)",
      birth: "2024-08-16",
      registerDate: "2024-08-19",
      registerTime: "13:56:06",
    },
    {
      id: "1728452821",
      name: "生产测试患者2号",
      userType: "病人(中级用户)",
      birth: "2024-10-09",
      registerDate: "2024-10-09",
      registerTime: "13:47:01",
    },
    {
      id: "1749740194",
      name: "测试患者3",
      userType: "病人(中级用户)",
      birth: "1989-07-11",
      registerDate: "2025-06-12",
      registerTime: "22:56:34",
    },
  ];
}

onMounted(fetchList);

const filtered = computed(() => {
  const k = keyword.value;
  if (!k) return list.value;
  return list.value.filter((x) => x.id.includes(k) || x.name.includes(k));
});

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize.value)));

const paged = computed(() => {
  const p = Math.min(page.value, totalPages.value);
  const start = (p - 1) * pageSize.value;
  return filtered.value.slice(start, start + pageSize.value);
});

function onSearch() {
  page.value = 1;
}
function onAvatarClick(p) {
  alert(`（占位）上传 ${p.name} 头像`);
}

/** ✅ 点姓名：进入医生端训练数据页（你按你的路由改 path） */
function selectPatient(p) {
  router.push({ path: "/app/doctor/data/train", query: { patientId: p.id } });
}

/** ✅ 头像上传：先占位，后续接接口 */
function onUploadAvatar(p) {
  alert(`上传头像：${p.name}（${p.id}）`);
}
</script>

<style scoped>
/* ✅ 这一套就是“你现在医生端风格” —— 卡片、表格、按钮、输入框 */
.wrap {
  padding: 12px;
}

.card {
  background: #fff;
  border: 1px solid #dfe6ee;
  border-radius: 14px;
  box-shadow: 0 6px 20px rgba(18, 38, 63, 0.06);
  overflow: hidden;
}

.card-head {
  background: #eaf4ff; /* 你说的淡蓝标题背景 */
  border-bottom: 1px solid #d9e9ff;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.card-title {
  font-size: 18px;
  font-weight: 800;
  color: #163a73;
}

.accent {
  color: #1b6fe8;
}

.tools {
  display: flex;
  align-items: center;
  gap: 10px;
}

.input {
  width: 240px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid #cfd8e3;
  border-radius: 10px;
  outline: none;
  background: #fff;
}

.btn {
  height: 34px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid #cfd8e3;
  background: #fff;
  cursor: pointer;
  font-weight: 700;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  border-color: #2b7de9;
  background: #2b7de9;
  color: #fff;
}

.table-box {
  padding: 12px 16px 8px;
}

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  border: 1px solid #dfe6ee;
  border-radius: 12px;
}

.table thead th {
  background: #f3f7fb;
  color: #3b4b5a;
  font-weight: 800;
  padding: 12px 10px;
  border-bottom: 1px solid #dfe6ee;
  text-align: left;
}

.th-center {
  text-align: center;
}

.table tbody td {
  padding: 12px 10px;
  border-bottom: 1px solid #edf2f7;
  color: #1f2d3d;
  vertical-align: middle;
}

.table tbody tr:hover {
  background: #f8fbff;
}

.td-strong {
  font-weight: 800;
  letter-spacing: 0.5px;
}

.link {
  color: #1b6fe8;
  font-weight: 800;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.td-center {
  text-align: center;
}

.avatar-cell {
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar-btn {
  width: 66px;
  height: 34px;
  border-radius: 10px;
  border: 1px dashed #9dbbe6;
  background: #f6fbff;
  color: #3b6fb6;
  font-weight: 800;
  cursor: pointer;
}

.empty {
  text-align: center;
  padding: 20px 0;
  color: #6b7b8c;
}

.footer {
  padding: 10px 16px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.pager {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.pager-info {
  font-weight: 800;
  color: #223b5a;
}

.pager-total {
  color: #6b7b8c;
  font-weight: 700;
  margin-left: 6px;
}

.back {
  color: #1b6fe8;
  font-weight: 800;
  text-decoration: none;
}

.back:hover {
  text-decoration: underline;
}

/* ===== avatar unified ===== */
.avatar-td{ text-align:center; vertical-align:middle; padding:8px 0;}
.avatar-center{ display:flex; justify-content:center; align-items:center;}
.avatar-uploader{
  width:56px;height:56px;border-radius:10px;
  border:1px dashed #9dbbe6;background:#f8fbff;
  display:flex;align-items:center;justify-content:center;
  font-size:12px;font-weight:700;color:#3b6fb6;
  cursor:pointer;box-sizing:border-box;
}

</style>