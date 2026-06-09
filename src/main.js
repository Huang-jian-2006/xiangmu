
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

router.beforeEach((to, from) => {
    const token = localStorage.getItem("pz_token")
    if (!token && to.path !== "/login") {
        router.push("/login")
    } else if (token && to.path === "/login") {
        router.push("/")
    }
})

app.use(createPinia())
app.use(router)

app.mount('#app')
