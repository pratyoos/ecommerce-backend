import mongoose, { Schema } from 'mongoose';
import { IReview } from '../types/index';

const reviewSchema = new Schema<IReview>({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  stars: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  description: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Review = mongoose.model<IReview>('Review', reviewSchema);
export default Review;
