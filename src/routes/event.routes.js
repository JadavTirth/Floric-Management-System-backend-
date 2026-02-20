const express = require('express');
const router = express.Router();
const eventController = require('../controllers/event.controller');
const { auth } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const { createEventSchema, updateEventSchema } = require('../validators/event.validator');

router.use(auth);

router.post('/', requireRole('admin', 'institute'), validate(createEventSchema), eventController.create);
router.get('/', eventController.getAll);
router.get('/:id', eventController.getById);
router.put('/:id', requireRole('admin', 'institute'), validate(updateEventSchema), eventController.update);
router.delete('/:id', requireRole('admin', 'institute'), eventController.remove);

module.exports = router;
