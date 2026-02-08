const express = require("express");
const router = express.Router();
const aiChatController = require("../controllers/aiChat");

// POST /api/ai/chat - Gửi tin nhắn cho AI
router.post("/chat", aiChatController.chat);

module.exports = router;
