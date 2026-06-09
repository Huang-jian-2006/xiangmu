<script setup>
import Header from '@/components/header.vue';
import http from '@/utils/request';
import { onMounted,reactive,ref } from "vue"
import {useCounterStore} from "@/stores/counter"
// onMounted(() => {
//     http.get("/auth/admin",
//         {
//             params: { pageNum: 1, pageSize: 10 }
//         }
//     ).then(result => {
//         console.log(result);
//     }).catch(error => {

//     })
//     http.get("/menu/selectlist").then(result => {
//         console.log(result);
//     })
// })
//编辑
const store=useCounterStore()
const accoutlist=store.accoutlist
const accoutform=reactive({
    name:"",
    phone:"",
    region: store.menulist.map(item => item.昵称),
    close:"",
    id:""
})
const beforeclose = () => {
    showstate.value = false
}
const change=(scope)=>{
    console.log(scope.row);
    showstate.value=true
    accoutform.phone=scope.row.phone
    accoutform.name=scope.row.name
    accoutform.id=scope.row.id
    console.log(accoutform);
}
const submit=(changfrom)=>{
    console.log(changfrom);
    beforeclose()
    store.changeaccoutlist(changfrom.id,changfrom.name,changfrom.phone,changfrom.close)
}
const showstate=ref(false)
</script>
<template>
    <div class="bigbox">
        <div class="textbox">
            <div>账号管理</div>
            <div>管理员可以进行编辑，权限修改后需要登出才会生效</div>
        </div>
        <el-table :data="accoutlist">
            <el-table-column prop="id" label="id" width="200" />
            <el-table-column prop="name" label="昵称" width="200" />
            <el-table-column prop="address" label="所属级别" width="200"/>
            <el-table-column prop="phone" label="手机号" width="200" />
            <el-table-column prop="status" label="状态" width="200" />
            <el-table-column prop="createTime" label="创建时间" width="200" />
            <el-table-column label="操作">
                <template #default="scope">
                    <el-button type="primary" @click="change(scope)">编辑</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-dialog
            v-model="showstate"
            title="编辑用户"
            width="35%"
            :before-close="beforeclose"
        >
            <el-form
            label-position="left"
            >
                <el-form-item label="手机号" label-width="100">
                    <el-input v-model="accoutform.phone"/>
                </el-form-item>
                <el-form-item label="昵称" required label-width="100">
                    <el-input v-model="accoutform.name"/>
                </el-form-item>
                <el-form-item label="菜单权限" required  label-width="100">
                    <el-select v-model="accoutform.close" placeholder="请选择权限级别" style="width: 200px;">
                        <el-option  
                            v-for="item in accoutform.region" 
                            :key="item" 
                            :label="item" 
                            :value="item" 
                        />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="beforeclose">取消</el-button>
                    <el-button type="primary" @click="submit(accoutform)">提交</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>
<style scoped>
.textbox{
    background-color: rgba(220, 227, 227);
    margin-bottom: 20px;
}
.textbox :first-child{
    padding: 10px;
    font-weight: 700;
}
.textbox :nth-child(2){
    padding: 0 10px 15px 10px;
}
.bigbox{
    padding: 25px;
}
</style>
