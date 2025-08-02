const notificationService = require('../services/notification.service');

const getAllTemplates = async (req, res) => {
  try {
    const templates = await notificationService.getAllTemplates();
    res.json(templates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getTemplateByEventKey = async (req, res) => {
  const { eventKey } = req.params;
  try {
    const template = await notificationService.getTemplateByEventKey(eventKey);
    if (!template) return res.status(404).json({ error: 'Template not found' });
    res.json(template);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllTemplates,
  getTemplateByEventKey
};
