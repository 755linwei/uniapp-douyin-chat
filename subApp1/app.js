// app.js 【正确完整版】
module.exports = app => {
  app.beforeStart(async () => {
    app.users = []; // 初始化用户列表
  });
// 👇 这一行必须有！必须在 app.js 里写，不能在 router.js 里直接跑
 app.io.route('checkoutLogin', app.io.controller.chat.checkoutLogin);
  // ✅ 监听客户端连接（正确）
  app.io.on('connection', socket => {
    console.log('User connected:', socket.id);

    // ✅ 【必须写在这里！】监听当前 socket 断开
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      
      const username = socket.username;
      if (!username) return;

      // 从用户列表删除
      const idx = app.users.findIndex(u => u.username === username);
      if (idx !== -1) app.users.splice(idx, 1);

      // 广播
      app.io.emit('deleteUser', { username, avatar: socket.avatar });
      app.io.emit('userList', app.users);
    });
  });
};