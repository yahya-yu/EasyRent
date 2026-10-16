import { Router } from 'express';
import {
  getItems,
  getMyItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} from '../controllers/itemController.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getItems));
// "/mine" must come before "/:id", otherwise Express would treat "mine" as an id.
router.get('/mine', requireAuth, asyncHandler(getMyItems));
router.get('/:id', asyncHandler(getItemById));
router.post('/', requireAuth, asyncHandler(createItem));
router.put('/:id', requireAuth, asyncHandler(updateItem));
router.delete('/:id', requireAuth, asyncHandler(deleteItem));

export default router;
