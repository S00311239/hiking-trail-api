import { Router } from 'express';
import { HikeController } from '../controllers/hikes';
import { validate } from '../middleware/validate.middleware';
import { createHikeZSchema, difficultyQuerySchema, updateHikeZSchema } from '../models/hike';

const router = Router();
const hikeController = new HikeController();

router.get('/', validate(difficultyQuerySchema, 'query'), hikeController.getHikes);
router.get('/:id', hikeController.getHikeById);
router.post('/', validate(createHikeZSchema), hikeController.createHike);
router.post('/:hikeId/reviews', hikeController.createReview);
router.put('/:hikeId/reviews/:reviewId', hikeController.updateReview);
router.put('/:id', validate(updateHikeZSchema), hikeController.updateHike);
router.delete('/:id', hikeController.deleteHike);

export default router;
