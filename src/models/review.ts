import { Schema, Types } from 'mongoose';
import { z } from 'zod';



/**
 * @swagger
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       required:
 *         - rating
 *         - comment
 *       properties:
 *         _id:
 *           type: string
 *           readOnly: true
 *         rating:
 *           type: integer
 *           minimum: 1
 *           maximum: 5
 *         comment:
 *           type: string
 *         reviewDate:
 *           type: string
 *           format: date-time
 *           readOnly: true
 */
export interface IReview {
    _id?: Types.ObjectId;
    rating: number;
    comment: string;
}

export const reviewSchema = new Schema<IReview>({
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    },
    comment: {
        type: String,
        required: true
    }
}, { timestamps: true });

export const createReviewZSchema = z.object({
    rating: z.number().int().min(1).max(5),
    comment: z.string().min(1)
});
