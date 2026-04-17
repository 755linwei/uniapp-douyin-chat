module.exports = () => {
  return async (ctx, next) => {
    // 这里可以做握手验证，为了兼容前端，我们简单放行
    // ctx.handshake.query 包含前端连接时带的参数
    await next();
  };
};