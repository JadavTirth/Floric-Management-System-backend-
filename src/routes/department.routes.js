const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/department.controller');
const { auth } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const { validate } = require('../middlewares/validation.middleware');
const { createDepartmentSchema, updateDepartmentSchema } = require('../validators/department.validator');

router.use(auth);
router.use(requireRole('admin', 'institute'));

router.post('/', validate(createDepartmentSchema), departmentController.create);
router.get('/', departmentController.getAll);
router.get('/:id', departmentController.getById);
router.put('/:id', validate(updateDepartmentSchema), departmentController.update);
router.delete('/:id', departmentController.remove);

module.exports = router;
