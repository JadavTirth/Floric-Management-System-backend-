const express = require('express');
const router = express.Router();
const eventWiseWinnerController = require('../controllers/eventWiseWinner.controller');
const { auth } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const {
  createEventWiseWinnerSchema,
  updateEventWiseWinnerSchema,
} = require('../validators/eventWiseWinner.validator');

router.use(auth);
router.use(requireRole('admin', 'institute'));

router.post('/', validate(createEventWiseWinnerSchema), eventWiseWinnerController.create);
router.get('/', eventWiseWinnerController.getAll);
router.get('/:id', eventWiseWinnerController.getById);
router.put('/:id', validate(updateEventWiseWinnerSchema), eventWiseWinnerController.update);
router.delete('/:id', eventWiseWinnerController.remove);

module.exports = router;
