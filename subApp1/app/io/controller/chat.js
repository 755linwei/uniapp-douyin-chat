const moment = require('moment'); // 需要安装 moment: npm install moment

class ChatController extends require('egg').Controller {
  async index() {
    // 默认首页，发送 HTML
    const { ctx } = this;
    ctx.render('index.html'); // 会去 public 目录找
  }

  // 1. 登录验证 (对应前端 checkoutLogin)
  async checkoutLogin() {
     console.log('====================='); // 👈 加这行
  console.log('收到 checkoutLogin 啦！'); // 👈 加这行
    const { ctx, app } = this;
    const { username, password } = ctx.args[0]; // 接收前端数据
     console.log('账号：', username, '密码：', password); // 👈 加这行
    const service = ctx.service;
    const result = await service.user.checkLogin(username, password);
  console.log('数据库验证结果：', result); // 👈 加这行
    // 返回给前端
    ctx.socket.emit('checkoutAnswer', {
      msg: result.msg,
      avatar: result.data?.avatar || ''
    });
  }

  // 2. 用户正式登录
  async login() {
    const { ctx, app } = this;
    const { username, avatar } = ctx.args[0];
    const socket = ctx.socket;

    // 简单的内存用户列表 (生产环境建议用 Redis)
    if (!app.users) app.users = [];
    const userExists = app.users.find(u => u.username === username);
    
    if (userExists) {
      socket.emit('loginError', { msg: '用户已在线' });
      return;
    }

    // 存储当前 socket 的用户信息
    socket.username = username;
    socket.avatar = avatar;
    app.users.push({ username, avatar });

    // 通知本人登录成功
    socket.emit('loginSuccess', { username, avatar });
    
    // 广播给所有人有新用户加入
    app.io.emit('addUser', { username, avatar });
    
    // 更新用户列表
    app.io.emit('userList', app.users);

    // 发送历史消息
    const history = await ctx.service.user.getHistoryMessages();
    history.forEach(msg => {
      if (msg.type === 'image') {
        socket.emit('receiveImage', msg);
      } else {
        socket.emit('receiveMessage', msg);
      }
    });
  }

  // 3. 发送文本消息
  async sendMessage() {
    const { ctx, app } = this;
    const data = ctx.args[0];
    const socket = ctx.socket;

    const time = moment().format('YY/MM/DD HH:mm');
    const saveData = {
      id: Date.now(), // 简单生成 ID，原项目逻辑有 bug，这里修正
      username: socket.username,
      content: data.content,
      time: time,
      avatar: socket.avatar,
      type: data.type
    };

    // 保存到数据库
    await ctx.service.user.saveMessage(saveData);
    
    // 广播给所有人
    app.io.emit('receiveMessage', saveData);
  }

  // 4. 发送图片 (逻辑同 sendMessage)
  async sendImage() {
    const { ctx, app } = this;
    const data = ctx.args[0];
    const socket = ctx.socket;

    const time = moment().format('YY/MM/DD HH:mm');
    const saveData = {
      id: Date.now(),
      username: socket.username,
      content: data.img, // 注意前端传来的字段是 img
      time: time,
      avatar: socket.avatar,
      type: 'image'
    };

    await ctx.service.user.saveMessage(saveData);
    app.io.emit('receiveImage', saveData);
  }

  // 5. 用户注册
  async registerUser() {
    const { ctx, app } = this;
    const userData = ctx.args[0];
    const socket = ctx.socket;

    const success = await ctx.service.user.register(userData);
    if (success) {
      socket.emit('registerSuccess');
    } else {
      socket.emit('registerError');
    }
  }

  // 处理用户断开连接 (需要在 app.js 中监听)
}

module.exports = ChatController;