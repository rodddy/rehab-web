export const Server = {
    // 医生端（PHP）
    doctor: "/api/doctor_httpPostMd.php",

    // 病人端（PHP）
    patient: "/api/upload_clientMd.php",

    // 登录 / 校验
    common: "/api/checkLogMd.php",
};

// 如果 Java 后端已经反向代理到 kmdrehab.com
export const ServerKMD = {
    insertPrescription: "/api/app/patient/inserActionChuFang",
};