<script setup>
import {ref} from 'vue'
//订单的假数据
const orderlist = ref([
    {
        id:Math.floor(Math.random() * 100),
        address:"天才医院",
        accacc:"就医陪诊（至尊版）",
        imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
        Phone:"13800000000",
        totalprice:"100",
        payprice:"0",
        ordertime:"2025-08-01 10:00:00",
        orderstate:"已取消",
        acceptstate:"未接单",
        contactphone:"13800000000",
    },
    {
        id:Math.floor(Math.random() * 100),
        address:"蠢货医院",
        accacc:"洗脑服务（豪华版）",
        imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
        Phone:"13800000000",
        totalprice:"100",
        payprice:"100",
        ordertime:"2024-08-01 10:00:00",
        orderstate:"待服务",
        acceptstate:"未接单",
        contactphone:"13800000000",
    },
    {
        id:Math.floor(Math.random() * 100),
        address:"傻瓜医院",
        accacc:"智商鉴定（豪华至尊版）",
        imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
        Phone:"13800000000",
        totalprice:"100",
        payprice:"100",
        ordertime:"2026-08-01 10:00:00",
        orderstate:"待服务",
        acceptstate:"未接单",
        contactphone:"13800000000",
    },
    {
        id:Math.floor(Math.random() * 100),
        address:"脑残医院",
        accacc:"颅内治疗（豪华至尊pro版）",
        imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
        Phone:"13800000000",
        totalprice:"100",
        payprice:"100",
        ordertime:"2027-08-01 10:00:00",
        orderstate:"已服务",
        acceptstate:"服务完成",
        contactphone:"13800000000",
    },
    {
        id:Math.floor(Math.random() * 100),
        address:"智障医院",
        accacc:"大脑切割（专家版）",
        imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
        Phone:"13800000000",
        totalprice:"100",
        payprice:"0",
        ordertime:"2027-08-01 10:00:00",
        orderstate:"待支付",
        acceptstate:"未接单",
        contactphone:"13800000000",
    },
    {
        id:Math.floor(Math.random() * 100),
        address:"疯子医院",
        accacc:"精神检测（豪华至尊promax版）",
        imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
        Phone:"13800000000",
        totalprice:"100",
        payprice:"0",
        ordertime:"2029-08-01 10:00:00",
        orderstate:"待服务",
        acceptstate:"未接单",
        contactphone:"13800000000",
    },
])
const trueoredlist=ref("")
trueoredlist.value = orderlist.value
//搜索订单号
const searchid = ref("")
//根据订单号查询订单
const searchorder = () => {
    if(searchid.value == ""){
        trueoredlist.value = orderlist.value
    }else{
        trueoredlist.value = orderlist.value.filter(item => item.id == searchid.value)
    }
}
const searchchange=()=>{
    if(searchid.value == ""){
        trueoredlist.value = orderlist.value
    }
}
</script>
<template>
    <div class="bigbox">
        <div class="textbox">
            <div>订单管理</div>
            <div>C端下单后可以查看所有订单状态，已支付订单可以完成陪护状态修改</div>
        </div>
        <div class="list">
            <input type="input" placeholder="订单号" class="searchinput" v-model="searchid" @blur="searchchange">
            <el-button type="primary" class="button" @click="searchorder">查询</el-button>
            <el-table :data="trueoredlist" style="width: 100%">
                <el-table-column prop="id" label="订单号" width="100" />
                <el-table-column prop="address" label="就诊医院" width="120" />
                <el-table-column prop="accacc" label="陪护服务" width="140" />
                <el-table-column label="头像" width="150">
                    <template #default="scope">
                        <el-image 
                            style="width: 50px; height: 50px; border-radius: 5px;"
                            :src="scope.row.imge" 
                            fit="cover"
                        />
                    </template>
                </el-table-column>
                <el-table-column prop="Phone" label="陪护师手机号" width="130" />
                <el-table-column prop="totalprice" label="总价" width="120" />
                <el-table-column prop="payprice" label="已付" width="120" />
                <el-table-column prop="ordertime" label="下单时间" width="180" />
                <el-table-column prop="orderstate" label="订单状态" width="100" />
                <el-table-column prop="acceptstate" label="接单状态" width="100" />
                <el-table-column prop="contactphone" label="联系人手机号"  width="130" />
            </el-table>
        </div>  
    </div>
</template>
<style lang="less" scoped>
.bigbox{
    padding: 25px;
}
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
.list{
    background-color: rgba(255, 255, 255, 0.8);
}
.searchinput{
    margin-left: 1100px;
    font-size: 12px;
    padding: 5px;
    width: 180px;
}
.button{
    margin: 20px;
}
</style>