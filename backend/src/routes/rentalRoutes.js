import { Router } from 'express';
import {
  createRentalRequest,
  getMyRequests,
  getIncomingRequests,
  updateRequestStatus,
  cancelRequest,
} from '../controllers/rentalController.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

// Every rental route needs a logged-in user.
router.use(requireAuth);

router.post('/', asyncHandler(createRentalRequest));
router.get('/mine', asyncHandler(getMyRequests));
router.get('/incoming', asyncHandler(getIncomingRequests));
router.patch('/:id/status', asyncHandler(updateRequestStatus));
router.delete('/:id', asyncHandler(cancelRequest));

export default router;
