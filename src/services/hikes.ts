import { HikeModel, IHike } from "../models/hike";
import { HydratedDocument } from 'mongoose';
import { IReview } from "../models/review";

export class HikeService {

     async getAllHikes(difficulty?: IHike["difficulty"]): Promise<IHike[]> 
     {

      const filter: { difficulty?: IHike["difficulty"] } = {};

      if (difficulty) {
          filter.difficulty = difficulty;
      }
      
       return await HikeModel.find(filter).lean<IHike[]>().exec();
      }

      async getHikeById(id: string): Promise<IHike | null> {
        return await HikeModel.findById(id).lean();
      }  

     async createHike(hikeData: IHike): Promise<HydratedDocument<IHike>> {
       const hike = new HikeModel(hikeData);
       return await hike.save();
     }
   
     async updateHike(id: string, hikeData: Partial<IHike>): Promise<IHike | null> {
       return await HikeModel.findByIdAndUpdate(id, hikeData, { returnDocument: 'after' }).lean();
     }
   
     async deleteHike(id: string): Promise<IHike | null> {
       return await HikeModel.findByIdAndDelete(id).lean();
     } 

     // reviews
      async createReview(hikeId: string, reviewData: IReview): Promise<HydratedDocument<IHike> | null> 
      {

      const hike = await HikeModel.findById(hikeId);

      if (!hike) {
          return null;
      }

      hike.reviews.push(reviewData);

      await hike.save();

      return hike; 
    }

async updateReview(
    hikeId: string,
    reviewId: string,
    reviewData: IReview
  ): Promise<HydratedDocument<IHike> | null> {

    const hike = await HikeModel.findById(hikeId);

    if (!hike) {
      return null;
    }

    const review = hike.reviews.find(
      (item) => item._id?.toString() === reviewId
    );

    if (!review) {
      return null;
    }

    review.rating = reviewData.rating;
    review.comment = reviewData.comment;

    await hike.save();

    return hike;
  }
}