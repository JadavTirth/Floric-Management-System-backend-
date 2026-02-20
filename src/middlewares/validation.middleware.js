const { error } = require('../utils/response');

const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error: validationError } = schema.validate(req[property], { abortEarly: false });
    if (validationError) {
      const message = validationError.details.map((d) => d.message).join(', ');
      return error(res, message, 400);
    }
    next();
  };
};

module.exports = { validate };
