<template>
  <view class="chat-page">
    <view class="header">聊天室</view>

    <!-- 1. 定义容器，对应配置中的 container: '#chat' -->
    <!-- 注意：给容器设置固定高度，否则可能高度为0看不见 -->
    <view id="chat" style="width: 100%; height: 600px; border: 1px solid #eee;"></view>
  </view>
</template>

<script>
import { loadMicroApp } from 'qiankun'
import { onMounted, onUnmounted } from 'vue'

let microApp = null

export default {
  setup() {
    onMounted(() => {
      // 2. 页面加载后，手动启动微应用
      // 这里直接复用你的配置
      microApp = loadMicroApp({
        name: 'subApp1',
        // 注意：Entry 最好指向 Egg.js 的根路径或渲染这个 HTML 的路由
        // 如果你的 index.html 是在 /public/ 下，确保 Egg 能访问到
        // entry: 'http://127.0.0.1:7001/public/index.html',
        entry: '/public/index.html',
        container: '#chat',
        props: {
          msg: '来自 UniApp 的问候'
        }
      })
    })

    onUnmounted(() => {
      // 3. 页面卸载时，必须手动卸载，否则切回上一页再进来会报错“容器已存在”
      if (microApp) {
        microApp.unmount()
        microApp = null
      }
    })
  }
}
</script>
