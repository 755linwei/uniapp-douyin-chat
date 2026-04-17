const path = require('path');

module.exports = appInfo => {
  const config = {};

  // 应用配置
  config.keys = appInfo.name + '_123456';

  // Socket.IO 配置
  config.io = {
    init: { 
      cors: { 
        origin: '*', 
        credentials: true 
      },
      // 关键点：必须配置这里，才会暴露静态文件
     transports: ['polling', 'websocket'] 
    },
    namespace: {
      '/': {
        connectionMiddleware: ['auth'], // 使用 auth 中间件
        packetMiddleware: ['packet'] // 使用 packet 中间件,
      },
    },
  };

  // 视图/静态资源配置 (为了能访问 public 下的 index.html)
  config.view = {
    defaultViewEngine: 'nunjucks',
    mapping: {
      '.html': 'nunjucks',
    },
  };

  // 数据库配置 (提取自原来的 config.js)
  config.mysql = {
    app: true,
    client: {
      host: '127.0.0.1',
      port: '3306',
      user: 'root',
      password: 'admin123', // 请根据实际情况修改
      database: 'websocket',
    },
  };
  //微前端相关
  // config.default.js
config.security = {
  domainWhiteList: ['http://127.0.0.1:5173'], // UniApp 开发服务器地址
};

config.cors = {
  // origin: 'http://127.0.0.1:5173', // 允许主应用域名
  origin: '*', // 允许主应用域名
  allowMethods: 'GET,HEAD,PUT,POST,DELETE,PATCH,OPTIONS',
  credentials: true, // 允许携带 Cookie
};

  return config;
};