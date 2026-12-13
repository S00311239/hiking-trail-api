import { Router } from 'express';
import { HikeController } from '../controllers/hikes';
import { validate } from '../middleware/validate.middleware';
import { createHikeZSchema, difficultyQuerySchema, hikeParamsSchema, updateHikeZSchema } from '../models/hike';

const router = Router();
const hikeController = new HikeController();

router.get('/', validate(difficultyQuerySchema, 'query'), hikeController.getHikes);
router.get('/:id', validate(hikeParamsSchema, 'params'), hikeController.getHikeById);
router.post('/', validate(createHikeZSchema), hikeController.createHike);
router.post('/:hikeId/reviews', hikeController.createReview);
router.put('/:hikeId/reviews/:reviewId', hikeController.updateReview);
router.put('/:id',validate(hikeParamsSchema, 'params'),  validate(updateHikeZSchema), hikeController.updateHike);
router.delete('/:id', validate(hikeParamsSchema, 'params'), hikeController.deleteHike);

export default router;
