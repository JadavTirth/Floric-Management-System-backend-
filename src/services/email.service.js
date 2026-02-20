const logger = require('../utils/logger');

const sendEmail = async (to, subject, body) => {
  try {
    // Placeholder for email integration (e.g., Nodemailer, SendGrid)
    logger.info(`Email would be sent to ${to}: ${subject}`);
    return { success: true };
  } catch (error) {
    logger.error('Email send error:', error);
    throw error;
  }
};

module.exports = { sendEmail };
