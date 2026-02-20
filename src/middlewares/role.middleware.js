const { error } = require('../utils/response');

const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return error(res, 'Authentication required.', 401);
    }
    // isAdmin grants full access; coordinator checks would need per-route logic with resource context
    if (req.user.isAdmin) {
      return next();
    }
    if (allowedRoles.length === 0) {
      return next();
    }
    return error(res, 'Insufficient permissions.', 403);
  };
};

module.exports = { requireRole };
