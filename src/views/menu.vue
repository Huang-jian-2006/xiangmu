<script setup>
import http from '@/utils/request';
import { reactive, ref ,onMounted} from 'vue'
import { useCounterStore } from '@/stores/counter' 

const store = useCounterStore() 

const showstate = ref(false)
const beforeclose = ()=> {
    showstate.value = false
    formRef.value.resetFields()
    treeRef.value.setCheckedKeys([])
}
const formvalue = ref({
    name:"",
})
onMounted(() => {
    http.get("/menu/list", {
    pageNum: 1,
    pageSize:1,
    }).then(result => {
        console.log(result);
    })
})
//权限选项
const data=ref([
    {
        id:1,
        label:"控制台",
    },
    {
        id:2,
        label:"权限管理",
        children:[
            {
                id:3,
                label:"账号管理",
            },
            {
                id:4,
                label:"菜单管理",
            }
        ]
    },
    {
        id:5,
        label:"DIDI陪诊",
        children:[
            {
                id:6,
                label:"陪护管理",
            },
            {
                id:7,
                label:"订单管理",
            }
        ]
    }
])
const treeRef=ref()
//提交和表单校验
const rules = reactive({
    name: [
        { required: true, message: '请输入权限名称', trigger: 'blur' },
    ],
})
const formRef=ref()
const submit=()=>{
    formRef.value.validate((valid) => {
        if (valid) {
            showstate.value=false
            const selectedLabels = treeRef.value.getCheckedNodes().filter(item => item.label !== "权限管理" && item.label !== "DIDI陪诊").map(item => item.label).join(',')
            store.addmenulist(formvalue.value.name, selectedLabels)
            formRef.value.resetFields()
            treeRef.value.setCheckedKeys([])
        } else {
            console.log('表单校验失败');
        }
    })
}
const handleDelete = (row) => {
  ElMessageBox.confirm(
    `确定要删除权限 "${row.昵称}" 吗?`,
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    store.deletemenulist(row.id)
    ElMessage({
      type: 'success',
      message: '删除成功',
    })
}).catch(() => {
    ElMessage({
      type: 'info',
      message: '已取消删除',
    })
})
}
</script>
<template>
    <div class="bigbox">
        <el-dialog
            v-model="showstate"
            title="添加权限"
            width="35%"
            :before-close="beforeclose"
        >
            <el-form
                :model="formvalue"
                :rules="rules"
                label-position="left"
                label-width="100"
                ref="formRef"
            >
                <el-form-item label="名称" prop="name">
                    <el-input v-model="formvalue.name" placeholder="请填写权限名称"></el-input>
                </el-form-item>
                <el-form-item label="权限">
                    <el-tree
                        ref="treeRef"
                        style="min-width: 300px"
                        :data="data"
                        show-checkbox
                        default-expand-all
                        node-key="id"
                        highlight-current
                        :props="defaultProps"
                     />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="beforeclose">取消</el-button>
                    <el-button type="primary" @click="submit">提交</el-button>
                </div>
            </template>
        </el-dialog>
        <div class="textbox">
            <div>菜单管理</div>
            <div>菜单规则通常对应一个控制器的方法，同时菜单栏数据也从规则中获取</div>
        </div>
        <div class="list">
            <el-button @click="showstate=true" type="primary" class="addbutt">
                <el-icon style="margin-right: 5px;"><Plus /></el-icon>
                新增
            </el-button>
            <el-table :data="store.menulist" style="width: 100%">
                <el-table-column prop="id" label="id" width="300" />
                <el-table-column prop="昵称" label="昵称" width="300" />
                <el-table-column prop="菜单权限" label="菜单权限" width="550" />
                <el-table-column label="操作">
                    <template #default="scope">
                        <el-button type="danger" @click="handleDelete(scope.row)">
                            <el-icon style="margin-right: 5px;"><Delete /></el-icon>
                            删除
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>
<style scoped>
.dialog-footer {
    display: flex;
    justify-content: flex-end;
}
.list{
    background-color: rgba(255, 255, 255, 0.8);
}

.addbutt{
    margin: 20px;
}
.textbox{
    background-color: rgba(220, 227, 227);
    margin-bottom: 20px;
}
.bigbox{
    padding: 25px;
}

.textbox :first-child{
    padding: 10px;
    font-weight: 700;
}
.textbox :nth-child(2){
    padding: 0 10px 15px 10px;
}
</style>