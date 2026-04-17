<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { getCurrentInstance } from 'vue'

onLaunch(() => {
  console.log('App Launch')

  // 1. 获取当前应用实例
  const instance = getCurrentInstance()

  uni.getSystemInfo({
    success: function (e: any) {
      // 安全检查：确保实例存在
      if (instance?.appContext?.config) {

        // #ifndef MP
        instance.appContext.config.globalProperties.StatusBar = e.statusBarHeight
        if (e.platform == 'android') {
          instance.appContext.config.globalProperties.CustomBar = e.statusBarHeight + 50
        } else {
          instance.appContext.config.globalProperties.CustomBar = e.statusBarHeight + 45
        }
        // #endif

        // #ifdef MP-WEIXIN
        instance.appContext.config.globalProperties.StatusBar = e.statusBarHeight
        let custom = wx.getMenuButtonBoundingClientRect()
        instance.appContext.config.globalProperties.Custom = custom
        instance.appContext.config.globalProperties.CustomBar = custom.bottom + custom.top - e.statusBarHeight
        // #endif

        // #ifdef MP-ALIPAY
        instance.appContext.config.globalProperties.StatusBar = e.statusBarHeight
        instance.appContext.config.globalProperties.CustomBar = e.statusBarHeight + e.titleBarHeight
        // #endif
      }
    },
  })
})

onShow(() => {
  console.log('App Show')
})
onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
// 字体图标
@import '@/styles/fonts.scss';
/*每个页面公共css */
/* @import "uni.scss"; */
@import 'colorui/main.css';
@import 'colorui/icon.css';

view,
navigator,
input,
scroll-view {
  box-sizing: border-box;
}

button::after {
  border: none;
}

swiper,
scroll-view {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

image {
  width: 100%;
  height: 100%;
  vertical-align: middle;
}

// 两行省略
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
