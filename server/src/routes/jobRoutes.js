import { Router } from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { listJobs, createJob, updateJob, deleteJob, stats } from '../controllers/jobController.js';
const router = Router();
router.use(protect);
router.get('/stats', stats);
router.route('/').get(listJobs).post([
  body('company').trim().notEmpty().withMessage('Company is required.'),
  body('role').trim().notEmpty().withMessage('Role is required.'),
  body('status').optional().isIn(['Applied', 'Interview', 'Offer', 'Rejected', 'Wishlist']).withMessage('Invalid status.'),
  body('notes').optional().isLength({ max: 2000 }).withMessage('Notes cannot exceed 2000 characters.')
], validate, createJob);
router.route('/:id').put(updateJob).delete(deleteJob);
export default router;
