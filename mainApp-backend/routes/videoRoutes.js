const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');

/**
 * @route GET /api/video
 * @desc 获取视频流
 */
router.get('/', videoController.getVideoList);

module.exports = router;