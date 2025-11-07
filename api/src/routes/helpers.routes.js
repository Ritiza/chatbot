const express = require('express');
const router = express.Router();
const { createSession, streamSSE } = require('../controllers/helpers.controller');
router.post('/create-session', createSession);
router.get('/stream-sse', streamSSE);
module.exports = router;
