<script setup>
import router from "@/router/index" 
import { useCounterStore } from '@/stores/counter'
const counterStore = useCounterStore()
const handleOpen = () => {
}
const handleClose = () => {
}
const navigateTo = (path) => {
  router.push(path)
  counterStore.addlist(path)
  const listItem = counterStore.list.find(item => item.path === path)
  if (listItem) {
    counterStore.setActiveItem(listItem.id)
  }
}
</script>
<template>


<el-menu
  active-text-color="#ffd04b"
  background-color="#545c64"
  class="el-menu-vertical-demo"
  default-active="2"
  text-color="#fff"
  @open="handleOpen"
  @close="handleClose"
>
  <h1 class="title">DIDI陪诊</h1>
  <el-menu-item index="1" @click="navigateTo('/contor')">
      <span><el-icon><Platform /></el-icon>控制台</span>
  </el-menu-item>
  <el-sub-menu index="2">
    <template #title>
      <span><el-icon><Grid /></el-icon>权限管理</span>
    </template>
    <el-menu-item-group >
      <el-menu-item index="1-1"  @click="navigateTo('/accout')"><el-icon><UserFilled /></el-icon>账号管理</el-menu-item>
      <el-menu-item index="1-2"  @click="navigateTo('/menu')"><el-icon><Menu /></el-icon>菜单管理</el-menu-item>
    </el-menu-item-group>
  </el-sub-menu>
  <el-sub-menu index="3"> 
    <template #title>
      <span><el-icon><BellFilled /></el-icon>DIDI陪诊</span>
    </template>
    <el-menu-item-group >
      <el-menu-item index="3-1"  @click="navigateTo('/accompany')"><el-icon><Checked /></el-icon>陪护管理</el-menu-item>
      <el-menu-item index="3-2"  @click="navigateTo('/order')"><el-icon><List /></el-icon>订单管理</el-menu-item>
    </el-menu-item-group>
  </el-sub-menu>
</el-menu>



</template>
<style scoped>
.title{
  text-align: center;
  color: aliceblue;
  font-size: 30px;
  padding: 25px 0;
}
</style>
<style lang="less">
element.style{
  --el-aside-width: 190px !important; 
}
.el-container{
  height: 100%;
  overflow: hidden;
}
.el-row{
  height: 100%;
  overflow: hidden;
}
.el-menu{
  height: 100%;
  overflow: hidden;
} 
</style>