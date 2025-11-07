const express = require('express');
const router = express.Router();
const { postChatStream } = require('../controllers/chat.controller');
router.post('/stream', postChatStream);
module.exports = router;
