const { NotificationTemplate } = require('../models');

const getAllTemplates = async () => {
  return await NotificationTemplate.findAll();
};

const getTemplateByEventKey = async (eventKey) => {
  return await NotificationTemplate.findOne({ where: { event_key: eventKey } });
};

module.exports = {
  getAllTemplates,
  getTemplateByEventKey
};
