const express = require('express');
const router = express.Router();
const groupController = require('../controllers/group.controller');
const { auth } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const { createGroupSchema, updateGroupSchema } = require('../validators/group.validator');

router.use(auth);

router.post('/', requireRole('admin', 'institute'), validate(createGroupSchema), groupController.create);
router.get('/', groupController.getAll);
router.get('/:id', groupController.getById);
router.put('/:id', requireRole('admin', 'institute'), validate(updateGroupSchema), groupController.update);
router.delete('/:id', requireRole('admin', 'institute'), groupController.remove);

module.exports = router;
