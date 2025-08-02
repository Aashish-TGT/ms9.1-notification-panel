const express = require('express');
const router = express.Router();
const controller = require('../controllers/notificationTemplateController');

// GET /templates
router.get('/', controller.getAllTemplates);

// GET /templates/:eventKey
router.get('/:eventKey', controller.getTemplateByEventKey);

module.exports = router;
