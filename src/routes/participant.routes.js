const express = require('express');
const router = express.Router();
const participantController = require('../controllers/participant.controller');
const { auth } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const { createParticipantSchema, updateParticipantSchema } = require('../validators/participant.validator');

router.use(auth);

router.post('/', validate(createParticipantSchema), participantController.create);
router.get('/', participantController.getAll);
router.get('/:id', participantController.getById);
router.put('/:id', validate(updateParticipantSchema), participantController.update);
router.delete('/:id', requireRole('admin', 'institute'), participantController.remove);

module.exports = router;
