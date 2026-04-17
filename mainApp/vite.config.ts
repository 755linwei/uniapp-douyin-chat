import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import commonjs from '@rollup/plugin-commonjs'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
server: {
   port: 5173,
   open: true,
   // 👇 添加 proxy 配置
    proxy: {
      // 拦截所有到 /public 开头的请求
      '/public': {
        target: 'http://127.0.0.1:7001', // 转发到你的 Egg.js 服务
        changeOrigin: true, // 必须开启，改变请求头中的 origin
        secure: false,     // 如果是 https 则设为 true
        // 路径重写：如果不需要重写，可以省略
        rewrite: (path) => path.replace(/^\/public/, '/public')
      },
    },
  },
  build: {
    // 开发阶段启用源码映射：https://uniapp.dcloud.net.cn/tutorial/migration-to-vue3.html#需主动开启-sourcemap
    sourcemap: process.env.NODE_ENV === 'development',
    minify: "terser", // 使用 terser 进行压缩，支持更多 ES6+ 语法
      terserOptions: {
    compress: {
      drop_console: true, // 移除 console
      drop_debugger: true // 移除 debugger
    }
  },
  plugins: [uni()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  // 核心配置：预构建有问题的依赖
  optimizeDeps: {
    include: [
      'qiankun',
      'lodash',
      '@babel/runtime/helpers/esm/asyncToGenerator',
      '@babel/runtime/regenerator',
       'import-html-entry',
      'single-spa',
      'lodash/concat',      // 显式包含报错的深层路径
     'lodash/mergeWith',   // 显式包含报错的深层路径
     'lodash/isFunction',
     'lodash/isPlainObject',
     'lodash/some',
     'lodash/cloneDeep',
    ]
  },


})
