<script setup>
import Aside from '@/components/Aside.vue';
import Header from '@/components/header.vue';
import bode from '@/components/bode.vue';
</script>
<template>
  <div class="common-layout">
    <el-container>
      <el-aside width="200px"><Aside/></el-aside>
      <el-container>
        <el-header><Header/></el-header>
        <el-main><bode/></el-main>
      </el-container>
    </el-container>
  </div>
</template>
<style lang="less" scoped>
  .el-header{
    padding: 0;
}
.common-layout{
    height: 100%;
}
.el-main{
  padding: 0 ;
}
</style>
