<script setup>
import { ref } from "vue"

//登入页和注册页的切换

const loginstate = ref(false)
const changstate = () => {
    loginstate.value = !loginstate.value
}

//验证码
import http from "@/utils/request"
import router from "@/router"
const getcodestate = ref(true)
const codetiem = ref(60)
const getcode = () => {
    console.log("验证码请求手机号:", loginphone.value.toString());
    http.post("/get/code", { tel: loginphone.value.toString() })
        .then(response => {
            console.log("验证码获取响应:", response);
            if (response.data.code === 10000) {
                alert("获取验证码成功")
            } else {
                alert("验证码获取失败：" + (response.data.message || "未知错误"));
            }
        })
        .catch(error => {
            console.error("验证码获取失败:", error);
            alert("网络请求失败，请稍后重试");
        });
    let time=setInterval(() => {
        codetiem.value--
        if (codetiem.value === 0) {
            clearInterval(time)
            getcodestate.value = !getcodestate.value
            codetiem.value=60
        }
    },1000)
    getcodestate.value=!getcodestate.value
}

//登入页手机的正则校验

const userphone = ref("")
const phonestate = ref(false)
const phoneReg = /^\d{11}$/
const validatePhone = () => {
    if (userphone.value === "") {
        phonestate.value=false
    } else {
        phonestate.value = !phoneReg.test(userphone.value)
    }
}

//登入页密码的校对

const password = ref(true)
const userpassword = ref("")
const valiuserpassword = () => {
    password.value = userpassword.value !== "";
}
//注册页手机的正则校验

const loginphone = ref("")
const loginphonestate=ref(false)
const valiloginPhone = () => {
     if (loginphone.value === "") {
        loginphonestate.value=false
    } else {
        loginphonestate.value = !phoneReg.test(loginphone.value)
    }
}

//注册页账号的正则校验

const account = ref("")
const accountstate = ref(false)
const accountReg = /^[0-9a-zA-Z]{6,12}$/
const valiaccount = () => {
    if (account.value === "") {
        accountstate.value = false
    } else {
        accountstate.value= !accountReg.test(account.value)
    }
}

//注册页密码校对
const loginpassword = ref("")
const loginpassword_ensure = ref("")
const loginpassword_state = ref(false)
const loginpassword_ensure_state = ref(false)
const loginpasswordReg=/^[0-9a-zA-Z]{6,12}$/
const valiloginpassword = () => {
    if (loginpassword.value === "") {
        loginpassword_state.value=false
    } else {
        loginpassword_state.value=!loginpasswordReg.test(loginpassword.value)
    }
}
const valiloginpassword_ensure_state = () => {
    if (loginpassword_ensure.value === "") {
        loginpassword_ensure_state.value = false
    } else {
        loginpassword_ensure_state.value = loginpassword_ensure.value !== loginpassword.value
    }
}
//注册
const validCode=ref("")
const register = () => {
    loginphonestate.value = !phoneReg.test(loginphone.value)
    accountstate.value= !accountReg.test(account.value)
    loginpassword_state.value = !loginpasswordReg.test(loginpassword.value)
    if (loginpassword_ensure.value !== loginpassword.value) {
        loginpassword_ensure_state.value = true
    } else {
        loginpassword_ensure_state.value = false
    }
    if (!loginphonestate.value && !accountstate.value && !loginpassword_state.value && !loginpassword_ensure_state.value) {
        http.post("/user/authentication", 
            { 
                userName: loginphone.value, 
                passWord: loginpassword.value, 
                validCode: validCode.value 
            }
        ).then(result => {
            console.log("注册响应数据:", result);
            if (result.data.code === 10000) {
                alert("注册成功")
                loginstate.value=false
            } else {
                alert("注册失败：" + (result.data.message || "未知错误"))
            }
        }).catch(error => {
            console.error("注册失败:", error);
            alert("网络请求失败，请稍后重试");
        })
    }
}
//登入
const login = () => {
    phonestate.value = !phoneReg.test(userphone.value)
    userpassword.value===""?password.value=false:password.value=true
    if (!phonestate.value && password.value) {
        http.post("/login", 
            { userName: userphone.value, passWord: userpassword.value },
            { headers: { terminal: 'h5' } }
        ).then(result => {       
            if (result.data.code === 10000) {
                const token = result.data.token || result.data.data?.token;
                if (token) {
                    localStorage.setItem("pz_token", token);
                    router.push("/");
                } else {
                    alert("登录成功但未获取到token");
                }
            } else {
                alert("登录失败：" + (result.data.message || "未知错误"));
            }
        }).catch(error => {
            console.log("登录错误:", error);
            alert("网络请求失败，请稍后重试");
        })
    }
}
</script>
<template>
    <div class="loginbox">
        <div class="bigbox">
            <img src="@/assets/image.png" alt="">
            <div class="login" v-show="!loginstate">
                <div class="chang" @click="changstate">注册账号</div>
                <div class="inputbox" :class="{ active: phonestate }">
                    <el-icon><Iphone /></el-icon>
                    <input class="input" type="text" placeholder="手机号" @blur="validatePhone" v-model="userphone">
                    <span class="warning" v-show="phonestate">请输入正确的手机号</span>
                </div>
                <div class="inputbox" :class="{ active: !password }">
                    <el-icon><Lock /></el-icon>
                    <input class="input" type="password" placeholder="密码" v-model="userpassword" @blur="valiuserpassword">
                    <span class="warning" v-show="!password">密码不可以为空</span>
                </div>
                <button class="sumit" @click="login">登入</button>
            </div>
            <div class="login" v-show="loginstate">
                <div class="chang" @click="changstate">返回登入</div>
                <div class="inputbox" :class="{active:accountstate}">
                    <el-icon><UserFilled /></el-icon>
                    <input class="input"  placeholder="账号" @blur="valiaccount" v-model="account">
                    <span class="warning" v-show="accountstate">请输入6到12位由数字和字母组成的账号</span>
                </div>
                <div class="inputbox" :class="{active:loginpassword_state}">
                    <el-icon><Lock /></el-icon>
                    <input class="input" type="password" placeholder="密码" v-model="loginpassword" @blur="valiloginpassword">
                    <span class="warning" v-show="loginpassword_state">请输入6到12位由数字和字母组成的密码</span>
                </div>
                <div class="inputbox" :class="{active:loginpassword_ensure_state}">
                    <el-icon><Lock /></el-icon>
                    <input class="input" type="password" placeholder="请再次输入密码" v-model="loginpassword_ensure" @blur="valiloginpassword_ensure_state">
                    <span class="warning" v-show="loginpassword_ensure_state">密码错误</span>
                </div>
                <div class="inputbox" :class="{ active: loginphonestate }">
                    <el-icon><Iphone /></el-icon>
                    <input class="input" type="text" placeholder="手机号" @blur="valiloginPhone" v-model="loginphone">
                    <span class="warning" v-show="loginphonestate">请输入正确的手机号</span>
                </div>
                <div class="inputbox">
                    <el-icon><Lock /></el-icon>
                    <input class="inputcode" type="text" placeholder="验证码"  v-model="validCode">
                    <span class="button" @click="getcode" v-show="getcodestate">获取验证码</span>
                    <span class="button" @click="getcode" v-show="!getcodestate">{{codetiem}}秒后重新获得</span>
                </div>
                <button class="sumit" @click="register">注册账号</button>
            </div>
        </div>
    </div>
</template>
<style lang="less" scoped>
img{
    height: 220px;
    display: block;
    margin: 0 auto;
}
.loginbox{
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100vh;
    background-color: rgb(240, 244, 245);
}
.login{
    width: 100%;
    padding: 30px;
    background-color: rgb(255, 255, 255);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border-radius: 12px;
    text-align: center;
}
.bigbox{
    text-align: center;
}
.chang{
    cursor: pointer;
    font-size: 15px;
    font-weight: bold;
    width: 100px;
    margin-bottom: 25px;
    color: #3484e6;
    transform: translateX(400px);
}
.inputbox{
    position: relative;
    margin: 0 auto 30px;
    width: 85%;
    height: 40px;
    border: 1px solid #52a3f0;
    border-radius: 4px;
    display: flex;
    align-items: center;
    padding: 0 12px;
    box-sizing: border-box;
    
    .el-icon {
        color: rgb(167, 171, 168);
        margin-right: 8px;
        font-size: 16px;
    }
    .warning{
        position: absolute;
        left: 12px;
        font-size: 15px;
        color: red;
        bottom: -24px;
        z-index: 1;
    }
}
.input{
    font-size: 14px;
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    padding: 0;
    color: #606266;
}
.sumit{
    cursor: pointer;
    display: block;
    margin: 30px auto 20px;
    background-color: #409eff;
    color: #fff;
    width: 85%;
    height: 40px;
    font-size: 16px;
    border: none;
    border-radius: 4px;
    transition: background-color 0.3s;
    
    &:hover {
        background-color: #66b1ff;
    }
}
.active{
    border: red solid 2px;
}
.inputcode{
    font-size: 14px;
    width: 70%;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    padding: 0;
    color: #606266;
}
.button{
    position: absolute;
    top: 0;
    right: 0;
    cursor: pointer;
    height: 100%;
    line-height: 38.67px;
    width: 30%;
    background-color: rgb(212, 215, 217);
    z-index: 1;
    text-align: center;
}
</style>