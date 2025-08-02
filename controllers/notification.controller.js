const {
  getNotificationTemplate,
  formatNotificationMessage
} = require('../services/notification.service');

async function sendTestNotification(req, res) {
  try {
    const { eventKey, userId, data } = req.body;

    const template = await getNotificationTemplate(eventKey);
    if (!template) return res.status(404).json({ error: "Template not found" });

    const formatted = await formatNotificationMessage(template, data);

    console.log(`Notify [${userId}] => ${formatted.title}: ${formatted.body}`);
    res.json({ success: true, notification: formatted });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal error" });
  }
}

module.exports = {
  sendTestNotification
};
