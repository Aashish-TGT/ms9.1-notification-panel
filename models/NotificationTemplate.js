// models/NotificationTemplate.js
module.exports = (sequelize, DataTypes) => {
  const NotificationTemplate = sequelize.define('NotificationTemplate', {
    event_key: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    body_template: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  }, {
    tableName: 'notification_templates',
    timestamps: false
  });

  return NotificationTemplate;
};
