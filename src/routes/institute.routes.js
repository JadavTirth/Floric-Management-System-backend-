const express = require('express');
const router = express.Router();
const instituteController = require('../controllers/institute.controller');
const { auth } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const { createInstituteSchema, updateInstituteSchema } = require('../validators/institute.validator');

router.use(auth);
router.use(requireRole('admin', 'institute'));

router.post('/', validate(createInstituteSchema), instituteController.create);
router.get('/', instituteController.getAll);
router.get('/:id', instituteController.getById);
router.put('/:id', validate(updateInstituteSchema), instituteController.update);
router.delete('/:id', instituteController.remove);

module.exports = router;
