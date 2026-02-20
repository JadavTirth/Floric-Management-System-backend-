const app = require('./app');
const config = require('./config/config');
const { connectDB } = require('./config/db');
const logger = require('./utils/logger');

const startServer = async () => {
  await connectDB();
  app.listen(config.port, () => {
    logger.info(`Server running on port ${config.port}`);
  });
};

startServer().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1);
});

