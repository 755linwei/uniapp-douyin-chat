module.exports = {
  globalTeardown: '@dcloudio/uni-automator/dist/teardown.js',
  testEnvironment: '@dcloudio/uni-automator/dist/environment.js',
  testTimeout: 15000,
  // 针对不同平台的特定配置
  testEnvironmentOptions: {
    h5: {
      url: "http://localhost:5173/#/", // 你的本地H5地址
      options: { headless: false } // 是否无头模式，调试时可设为false看界面
    },
    "mp-weixin": {
      // 微信开发者工具的路径，通常会自动查找
      // executablePath: "C:/.../cli.bat"
    },
    "app-plus": {
      android: {
        // 自定义基座路径，如果不配置则使用默认基座
      }
    }
  },
  testMatch: ["**/__tests__/**/*test.[jt]s?(x)"] // 测试文件匹配规则
}
