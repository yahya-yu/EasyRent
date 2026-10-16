import { Router } from 'express';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getCategories));
router.post('/', requireAuth, requireAdmin, asyncHandler(createCategory));
router.put('/:id', requireAuth, requireAdmin, asyncHandler(updateCategory));
router.delete('/:id', requireAuth, requireAdmin, asyncHandler(deleteCategory));

export default router;
