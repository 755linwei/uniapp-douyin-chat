const Service = require('egg').Service;
const mysql = require('mysql');

class UserService extends Service {
  // 创建数据库连接 (模拟原来的 db.js)
  getConnection() {
    return mysql.createConnection(this.app.config.mysql.client);
  }
// 手动写连接配置，不再依赖 this.app.config.mysql.client
  // getConnection() {
  //   return mysql.createConnection({
  //     host: 'localhost',
  //     port: 3306,
  //     user: 'root',
  //     password: '你的密码',
  //     database: '你的数据库名'
  //   });
  // }
  // 查询所有数据 (通用方法)
  async query(sql) {
    const connection = this.getConnection();
    return new Promise((resolve, reject) => {
      connection.query(sql, (err, result) => {
        connection.end(); // 用完即关
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  // 检查用户登录
  async checkLogin(username, password) {
    const sql = `SELECT * FROM usersInformation WHERE username = '${username}'`;
    const results = await this.query(sql);
    if (results.length === 0) return { success: false, msg: '用户名不存在' };
    if (results[0].password !== password) return { success: false, msg: '用户密码错误' };
    return { success: true, msg: '用户密码正确', data: results[0] };
  }

  // 注册用户
  async register(userData) {
    const { username, password, sex, avatar } = userData;
    // 先检查是否存在
    const checkSql = `SELECT * FROM usersInformation WHERE username = '${username}'`;
    const checkResults = await this.query(checkSql);
    if (checkResults.length > 0) return false;

    const sql = `INSERT INTO usersInformation (username, password, sex, avatar) VALUES ('${username}', '${password}', '${sex}', '${avatar}')`;
    await this.query(sql);
    return true;
  }

  // 获取历史消息 (用于初始化)
  async getHistoryMessages() {
    const sql = 'SELECT * FROM message ORDER BY id ASC';
    return await this.query(sql);
  }

  // 保存消息
  async saveMessage(message) {
    const { id, username, content, time, avatar, type } = message;
    const sql = `INSERT INTO message (id, username, content, time, avatar, type) VALUES (${id}, '${username}', '${content}', '${time}', '${avatar}', '${type}')`;
    await this.query(sql);
  }
}

module.exports = UserService;