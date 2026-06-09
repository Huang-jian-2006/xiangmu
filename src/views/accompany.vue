<script setup>
import { useCounterStore } from '@/stores/counter' 
import {ref} from 'vue'
const store = useCounterStore()
//陪护师form
const showstate=ref(false)
const beforeclose=()=>{
    showstate.value=false
    formvalue.value={
        id: Math.floor(Math.random() * 100),
        name: '',
        imge: '',
        sex: '',
        age: 18,
        phone: "",
    }
}
const sex=[
    {
        value:'男',
        label:'男'
    },
    {
        value:'女',
        label:'女'
    }
]
const formvalue=ref({
    id: Math.floor(Math.random() * 100),
    name: '',
    imge: '',
    sex: '',
    age: 18,
    phone: "",
})
//编辑陪护师
const handleDelete=(item)=>{
    console.log(item);
    formvalue.value.id=item.id
    formvalue.value.name=item.name
    formvalue.value.imge=item.imge
    formvalue.value.sex=item.sex
    formvalue.value.age=item.age
    formvalue.value.phone=item.phone
    showstate.value=true
}

const handleAvatarChange = (uploadFile) => {
  formvalue.value.imge = URL.createObjectURL(uploadFile.raw)
}

//提交和表单校验
const rules=ref({
    name: [
        { required: true, message: '请输入昵称', trigger: 'blur' },
    ],
    imge: [
        { required: true, message: '请上传头像', trigger: 'blur' },
    ],
    sex: [
        { required: true, message: '请选择性别', trigger: 'change' },
    ],
    age: [
        { required: true, message: '请输入年龄', trigger: 'blur' },
    ],
    phone: [
        { required: true, message: '请输入手机号', trigger: 'blur' },
        { pattern: /^1\d{10}$/, message: '请输入正确的11位手机号', trigger: 'blur' }
    ],
})
const formRef = ref(null) 
const submit=()=>{
    formRef.value.validate((valid) => {
        if (valid) {
            console.log('表单校验通过，提交数据:', formvalue.value)
            console.log(formvalue.value);
            store.addAccompanylist(formvalue.value)
            beforeclose() 
        } else {
            console.log('表单校验不通过，请输入正确信息')
            return false
        }
    })
}
//删除陪护师
const tableRef=ref(null)
const handleDeleteAccompany = () => {
   console.log(tableRef.value.getSelectionRows());
   tableRef.value.getSelectionRows().forEach(item => {
    store.deleteAccompanylist(item.id)
   })
  }
</script>
<template>
    <div>
        <el-dialog
                v-model="showstate"
                title="陪护师"
                width="30%"
                :before-close="beforeclose"
            >
                <el-form
                    :model="formvalue"
                    :rules="rules"
                    label-position="left"
                    label-width="100"
                    ref="formRef"
                >
                    <el-form-item required label="昵称" prop="name">
                        <el-input v-model="formvalue.name" placeholder="请输入昵称" style="width: 360px"></el-input>
                    </el-form-item>
                    <el-form-item required label="头像" prop="imge">
                        <el-upload
                            action="#"
                            list-type="picture-card"
                            :auto-upload="false"
                            :on-change="handleAvatarChange"
                            :show-file-list="false"
                        >
                            <img v-if="formvalue.imge" :src="formvalue.imge" class="avatar" />
                            <el-icon v-else><Plus /></el-icon>
                        </el-upload>
                    </el-form-item>
                    <el-form-item required label="性别" prop="sex">
                        <el-select v-model="formvalue.sex" placeholder="男" style="width: 140px">
                          <el-option
                            v-for="item in sex"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="年龄" prop="age">
                            <el-input-number v-model="formvalue.age" :min="1" :max="100"/>
                    </el-form-item>
                    <el-form-item required label="手机号" prop="phone">
                        <el-input v-model="formvalue.phone" placeholder="请输入手机号" style="width: 360px"></el-input>
                    </el-form-item>
                </el-form>
                <template #footer>
                    <div class="dialog-footer">
                        <el-button @click="beforeclose">取消</el-button>
                        <el-button type="primary" @click="submit">提交</el-button>
                    </div>
                </template>
            </el-dialog>
        <div class="bigbox">
            <div class="textbox">
                <div>陪护管理</div>
                <div>陪护师可以进行创建和修改，设置对应生效状态控制C端选择</div>
            </div>
            <div class="list">
                <el-button :icon="Plus" @click="showstate=true" type="primary" class="addbutt">
                    <el-icon style="margin-right: 5px;"><Plus /></el-icon>
                    新增
                </el-button>
                <el-popconfirm
                  confirm-button-text="确认"
                  cancel-button-text="取消"
                  :icon="InfoFilled"
                  icon-color="#626AEF"
                  title="确认删除选中的陪护吗？"
                  @confirm="handleDeleteAccompany"
                >
                  <template #reference>
                    <el-button type="danger" class="addbutt">
                        <el-icon style="margin-right: 5px;"><Delete /></el-icon>
                        删除
                    </el-button>
                  </template>
                </el-popconfirm>
                <el-table 
                :data="store.accompanylist" 
                style="width: 100%"
                ref="tableRef"
                >
                    <el-table-column type="selection" width="55" />
                    <el-table-column prop="id" label="id" width="150" />
                    <el-table-column prop="name" label="昵称" width="150" />
                    <el-table-column label="头像" width="150">
                        <template #default="scope">
                            <el-image 
                                style="width: 50px; height: 50px; border-radius: 5px;"
                                :src="scope.row.imge" 
                                fit="cover"
                            />
                        </template>
                    </el-table-column>
                    <el-table-column prop="sex" label="性别" width="150" />
                    <el-table-column prop="phone" label="手机号" width="200" />
                    <el-table-column prop="state" label="状态" width="150" />
                    <el-table-column prop="createTime" label="创建时间" width="200" />
                    <el-table-column label="操作">
                        <template #default="scope">
                            <el-button type="primary" @click="handleDelete(scope.row)">编辑</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>  
    </div>
</template>
<style lang="less" scoped>
.dialog-footer {
    display: flex;
    justify-content: flex-end;
}
.addbutt{
    margin: 20px;
}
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
.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.list{
    background-color: rgba(255, 255, 255, 0.8);
}
</style>