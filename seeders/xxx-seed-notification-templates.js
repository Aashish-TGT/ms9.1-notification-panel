'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('notification_templates', [
      {
        event_key: 'user_registered',
        title: 'Welcome to Our App',
        body_template: 'Thank you for signing up!',
      },
      {
        event_key: 'password_reset',
        title: 'Reset Your Password',
        body_template: 'Click the link to reset your password.',
      },
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('notification_templates', null, {});
  }
};
