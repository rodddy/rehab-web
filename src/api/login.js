import axios from "axios";
import MD5 from "crypto-js/md5";
import { Server } from "@/config/server";

export async function login({ username, password }) {
    const form = new URLSearchParams();
    form.append("action", "checkLogin");
    form.append("username", username);
    form.append("password", MD5(password).toString());

    const res = await axios.post(Server.common, form, {
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
    });

    return res.data;
}