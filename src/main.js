import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import router from '@/router/index'
import locale from 'element-plus/es/locale/lang/zh-cn' //引入element-plus中文包
import 'element-plus/dist/index.css'
import '@/style/index.scss'

import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate) //pinia持久化插件

const app = createApp(App)

app.use(router)
app.use(ElementPlus, { locale })
app.use(pinia)
app.mount('#app')
