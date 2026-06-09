import router from "@/router";
import axios from "axios";
const http = axios.create({
    baseURL: "https://v3pz.itndedu.com/v3pz",
    timeout: 10000
})

http.interceptors.request.use(function (config) {
    const token = localStorage.getItem("pz_token");
    const whiteUrl = ["/get/code", "/user/authentication", "/login"]
    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
        config.headers["x-token"] = token;
    }
    return config;
}, function (error) {
    return Promise.reject(error);
});

http.interceptors.response.use(function (response) {
    // if (response.data.code === -2) {
    //     localStorage.removeItem("pz_token");
    //     router.push("/login");
    // }
    return response;
}, function (error) {
    return Promise.reject(error);
});
export default http




