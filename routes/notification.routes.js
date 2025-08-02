const express = require('express');
const router = express.Router();
const { sendTestNotification } = require('../controllers/notification.controller');

router.post('/test-send', sendTestNotification);

module.exports = router;
