const express = require('express');
const router = express.Router();
const notificationTemplateController = require('../controllers/notificationTemplateController');

router.get('/', notificationTemplateController.getAllTemplates);
router.get('/:eventKey', notificationTemplateController.getTemplateByEventKey);

module.exports = router;
