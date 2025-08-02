const express = require('express');
const app = express();
require('dotenv').config();

// Middlewares
app.use(express.json());

// Routes
const notificationRoutes = require('./routes/notification.routes');       // Existing notification route
const templateRoutes = require('./routes/templateRoutes'); // New notification template route

// Mount routes
app.use('/api/notifications', notificationRoutes);
app.use('/api/templates', templateRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
