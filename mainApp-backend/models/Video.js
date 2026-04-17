const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
  video_id: { type: String, required: true, unique: true },
  nickname: { type: String, required: true },
  avatar_url: { type: String, default: '' }, // 补充头像字段
  video_describe: { type: String, default: '' },
  cover_url: { type: String, required: true }, // 封面 CDN
  video_url: { type: String, required: true }, // 视频 CDN
  dianzan: { type: Number, default: 0 },
  pinglun: { type: Number, default: 0 },
  zhuanfa: { type: Number, default: 0 },
  is_dianzan: { type: Boolean, default: false }, // 是否点赞
  create_time: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Video', VideoSchema);