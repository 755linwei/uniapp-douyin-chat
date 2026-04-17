// 这是 Egg 官方标准写法！！！
module.exports = app => {
  const { router, controller, io } = app;

  // Socket 路由 —— 官方就是这么写！
  io.of('/').route('checkoutLogin', io.controller.chat.checkoutLogin);
  io.of('/').route('login', io.controller.chat.login);
  io.of('/').route('sendMessage', io.controller.chat.sendMessage);
  io.of('/').route('sendImage', io.controller.chat.sendImage);
  io.of('/').route('registerUser', io.controller.chat.registerUser);
};