<script setup>
import { useCounterStore } from "@/stores/counter";
import router from "@/router";
import { onMounted } from 'vue';
const store = useCounterStore();

const clickhead = (path, id) => {
  store.setActiveItem(id); 
  router.push(path)
}

const closeItem = (id) => {
  store.closelist(id)
}

onMounted(() => {
  const currentPath = router.currentRoute.value.path;
  const currentItem = store.showlist.find(item => item.path === currentPath);
  if (currentItem) {
    store.setActiveItem(currentItem.id);
  }
});
const layout=()=>{
  localStorage.removeItem("pz_token")
  window.location.href = "/login"
}
</script>
<template>
    <div class="bigbox">
        <div class="headrelf flexbox">
            <el-icon class="icon" size="20"><Fold /></el-icon>
        </div>
        <div class="middle-text flexbox">
          <div 
            class="flexbox headbox" 
            @click="clickhead(item.path, item.id)" 
            v-for="item in store.showlist" 
            :key="item.id"
            :class="{ 'active': store.activeItem === item.id }"
          >
            <el-icon class="headericon">
              <component :is="item.icon.split(' /')[0]" />
            </el-icon>
            <span class="headertext">{{ item.text }}</span>
            <el-icon class="close-icon" @click.stop="closeItem(item.id)">
              <Close />
            </el-icon>
          </div> 
        </div>
        <div class="headright">
            <el-dropdown>
              <div class="el-dropdown-link">
                <div class="flexbox">
                  <el-avatar src="src\assets\touxiang.jpg"/>
                  <div>huangjian</div>
                </div>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="layout">退出</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
        </div>
    </div>
</template>
<style lang="less" scoped>
.flexbox{
    display: flex;
    align-items: center;
}

.bigbox{
    border-bottom: #f4f4f4 solid 1px;
    display: flex;
    align-items: center;
    height: 100%;
    padding-right: 20px;
    .headrelf{
        height: 100%;
        .icon{
            width: 45px;
            height: 100%;
        }
        .icon:hover{
            background-color: #f5f5f5;
            cursor: pointer;
        }
    }
    .middle-text {
        cursor: pointer;
        flex-shrink: 0; 
        height: 100%;
        .headbox{
          position: relative;
          padding-left: 10px;
          padding-right: 30px;
          height: 100%;
          &.active {
            background-color: #e6f7ff;
            color: #1890ff;
            &:hover {
              background-color: #e6f7ff;
            }
          }
        }
        .headericon{
          margin-left: 5px;
          margin-right: 10px;
          height: 100%;
        }
        .headertext{
          margin-left: 3px;
          margin-right: 20px;
          font-size: 20px;
        }
        .headbox:hover{
          .close-icon{
            display: block;
          }
          .close-icon:hover{
            color: #606266;
            background-color: #e6e6e6;
            border-radius: 50%;
          }
          background-color: #f4f4f4;
        }
        .close-icon {
          display: none;
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 20px;
          font-weight: 700;
          color: #292a2c;
          cursor: pointer;
        }
    }
    .headright {
        margin-left: auto; 
    }
}
:focus-visible{
    outline: -webkit-focus-ring-color auto 0px;
}
</style>