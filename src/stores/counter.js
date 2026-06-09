import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment(selte) {
    selte = true;
    console.log(selte);
  }
  const list = ref([
    { id: 0, text: "控制台", path: "/contor", icon: "Platform /", state: false },
    { id: 1, text: "账号管理", path: '/accout', icon: "UserFilled /", state: false },
    { id: 2, text: "菜单管理", path: '/menu', icon: "Menu /", state: false },
    { id: 3, text: "陪护管理", path: '/accompany', icon: "Checked /", state: false },
    { id: 4, text: "订单管理", path: '/order', icon: "List /", state: false },
  ])
  const showlist = ref([])
  const activeItem = ref(null)

  function addlist(path) {
    list.value.forEach(item => {
      if (item.path === path && item.state === false) {
        item.state = true
        showlist.value.push({ id: item.id, text: item.text, path: item.path, icon: item.icon })
      }
    })
    console.log(showlist.value)
  }

  function closelist(id) {
    showlist.value = showlist.value.filter((item) => item.id != id)
    list.value.forEach(item => {
      if (item.id === id && item.state === true) {
        item.state = false
      }
    })
    if (activeItem.value === id) {
      activeItem.value = null
    }
  }
  function setActiveItem(id) {
    activeItem.value = id
  }

  //权限管理的数据及其修改
  const menulist = ref([{
    id: 1,
    昵称: "DIDI",
    菜单权限: "账号管理，菜单管理，陪护管理，订单管理",
    操作: "编辑"
  },
  {
    id: 2,
    昵称: "超级管理员",
    菜单权限: "账号管理，菜单管理，陪护管理，订单管理",
    操作: "编辑"
  },
  {
    id: 3,
    昵称: "无敌管理员",
    菜单权限: "账号管理，菜单管理，陪护管理，订单管理",
    操作: "编辑"
  },
  {
    id: 4,
    昵称: "超级无敌管理员",
    菜单权限: "账号管理，菜单管理，陪护管理，订单管理",
    操作: "编辑"
  },
  ])
  const addmenulist = function (name, list) {
    menulist.value.push({
      id: menulist.value.length + 1,
      昵称: name,
      菜单权限: list,
      操作: "编辑"
    })
  }

  function deletemenulist(id) {
    menulist.value = menulist.value.filter(item => item.id !== id)
  }

  //账号管理的数据及其修改
  const accoutlist = ref([
    {
      id: 1,
      name: "huang",
      address: "超级管理员",
      phone: "13800000000",
      status: "正常",
      createTime: "2026-01-01"
    },
    {
      id: 2,
      name: "jian",
      address: "无敌管理员",
      phone: "13800000000",
      status: "正常",
      createTime: "2026-01-02"
    },
    {
      id: 3,
      name: "huangjian",
      address: "超级无敌管理员",
      phone: "13800000000",
      status: "禁用",
      createTime: "2026-01-03"
    }
  ])
  function changeaccoutlist(id, name, phone, close) {
    accoutlist.value.forEach(item => {
      if (item.id === id) {
        item.name = name
        item.phone = phone
        item.address = close
      }
    })
  }
  //陪护师的假数据
  const accompanylist = ref([
    {
      id: 1,
      name: "黄",
      imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
      sex: "男",
      age: 19,
      phone: "13800000000",
      state: "正常",
      createTime: "2026-01-01"
    },
    {
      id: 2,
      name: "检",
      imge: new URL('../assets/touxiang.jpg', import.meta.url).href,
      sex: "男",
      age: 19,
      phone: "13800000000",
      state: "正常",
      createTime: "2026-01-02"
    }
  ])
  const addAccompanylist = (formvalue) => {
    const index = accompanylist.value.findIndex(item => item.id === formvalue.id)
    if (index !== -1) {
      accompanylist.value[index] = {
        ...accompanylist.value[index],
        name: formvalue.name,
        imge: formvalue.imge,
        sex: formvalue.sex,
        age: formvalue.age,
        phone: formvalue.phone
      }
    } else {
      accompanylist.value.push({
        id: formvalue.id,
        name: formvalue.name,
        imge: formvalue.imge,
        sex: formvalue.sex,
        age: formvalue.age,
        phone: formvalue.phone,
        state: "正常",
        createTime: new Date().toLocaleDateString()
      })
    }
  }
  const deleteAccompanylist = (id) => {
    accompanylist.value = accompanylist.value.filter(item => item.id !== id)
  }
  return { deleteAccompanylist, addAccompanylist, accompanylist, deletemenulist, changeaccoutlist, accoutlist, menulist, addmenulist, count, doubleCount, increment, addlist, list, showlist, closelist, activeItem, setActiveItem }
})