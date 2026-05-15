import { createRouter, createWebHashHistory } from "vue-router";

import RehabLogin from "../views/RehabLogin.vue";

// 公开页
import StrokeFocus from "../views/StrokeFocus.vue";
import About from "../views/About.vue";
import Products from "../views/Products.vue";
import Contact from "../views/Contact.vue";

// 病人端 Layout
import PatientLayout from "../layouts/DashboardLayout.vue";
import BasicInfo from "../views/patient/BasicInfo.vue";
import Record from "../views/patient/Record.vue";
import Prescription from "../views/patient/Prescription.vue";
import TrainData from "../views/patient/TrainingData.vue";
import EvalData from "../views/patient/EvalData.vue";
import Report from "../views/patient/Report.vue";
import Feedback from "../views/patient/Feedback.vue";

// 医生端 Layout
import DoctorLayout from "../layouts/DoctorLayout.vue";
import DoctorProfile from "../views/doctor/DoctorProfile.vue";
import DoctorPatientAll from "../views/doctor/PatientList.vue";
import DoctorPatientCreate from "../views/doctor/CreatePatient.vue";
import DoctorPrescriptionList from "../views/doctor/PrescriptionSelectPatient.vue";
import DoctorPrescriptionHandle from "../views/doctor/PrescriptionReview.vue";
import DoctorVideo from "../views/doctor/VideoGuidance.vue";
import DoctorEvalData from "../views/doctor/DoctorEvalData.vue";
import DoctorTrainData from "../views/doctor/DoctorTrainData.vue";
import DoctorReport from "../views/doctor/DoctorReport.vue";
import DoctorFeedBack from "../views/doctor/DoctorFeedBack.vue";

const routes = [
    { path: "/", redirect: "/login" },
    { path: "/login", component: RehabLogin },
    // 公开页
    { path: "/stroke", component: StrokeFocus },
    { path: "/about", component: About },
    { path: "/products", component: Products },
    { path: "/contact", component: Contact },
    { path: "/Register", component: RehabLogin },
    // 病人端
    {
        path: "/app/patient",
        component: PatientLayout,
        children: [
            { path: "", redirect: "/app/patient/basic" },
            { path: "basic", component: BasicInfo },
            { path: "record", component: Record },
            { path: "prescription", component: Prescription },
            { path: "data/train", component: TrainData },
            { path: "data/eval", component: EvalData },
            { path: "report", component: Report },
            { path: "feedback", component: Feedback },
        ],
    },
    // 医生端
   {
        path: "/app/doctor",
        component: DoctorLayout,
        children: [
            { path: "", redirect: "/app/doctor/profile" },
            // 医生信息（原“回到主页”）
            { path: "profile", component: DoctorProfile },
            // 病人管理（二级）
            { path: "patient/all", component: DoctorPatientAll },
            { path: "patient/create", component: DoctorPatientCreate },
            // 康复处方（二级）
            { path: "prescription/list", component: DoctorPrescriptionList },
            { path: "prescription/handle", component: DoctorPrescriptionHandle },
            //视频指导
            { path: "video" ,component: DoctorVideo },
            // 康复数据（二级）
            { path: "data/train", component: DoctorTrainData },
            { path: "data/eval", component: DoctorEvalData },
            { path: "report", component: DoctorReport },
            { path: "feedback", component: DoctorFeedBack },

        ],
    }

];

export default createRouter({
    history: createWebHashHistory(),
    routes,
});