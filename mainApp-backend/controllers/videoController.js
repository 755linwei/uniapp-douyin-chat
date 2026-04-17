const Video = require('../models/Video');

// 获取视频列表
exports.getVideoList = async (req, res) => {
    try {
       // 1. 获取前端传的分页参数：页码、每页数量
  // 前端不传就默认 page=1，page_size=20
    const page = parseInt(req.query.page) || 1;
    const page_size = parseInt(req.query.page_size) || 20;
    const total = await Video.countDocuments(); // 查询总条数
    // 计算跳过数量
    const skip = (page - 1) * page_size;

    // 查询数据库
    const list = await Video.find()
      .sort({ create_time: -1 }) // 按时间倒序
      .skip(skip)
      .limit(page_size);

    // 返回数据结构，适配前端 res.data.data.list
    res.json({
      code: 200,
      msg: 'success',
      data: {
        list: list,
        total: total,
        page: page,
        page_size: page_size
      }
    });

  } catch (error) {
    res.status(500).json({ code: 500, msg: '服务器错误', error: error.message });
  }
};