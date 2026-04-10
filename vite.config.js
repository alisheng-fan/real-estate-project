import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { px2rem } from 'vite-plugin-px-rem'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    px2rem({//rem自适应
      width: 1920,//设计稿宽度
      rootFontSize: 16,//根字体大小
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    // 设置代理规则
    port: 8765,
    host: '0.0.0.0', // 实现内外网访问ip
    proxy: {
      '/LoginApi/': {//登陆相关
        target: 'http://183.2.231.106:8081',//后端服务器
        changeOrigin: true,//是否改变源地址
        rewrite: (path) => path.replace(/^\/LoginApi/, ''),//重写路径
      },
      '/SystemApi/': {//后台相关
        target: 'http://183.2.231.106:8025',//后端服务器
        changeOrigin: true,//是否改变源地址
        rewrite: (path) => path.replace(/^\/SystemApi/, ''),//重写路径
      }
    }
  }
})
