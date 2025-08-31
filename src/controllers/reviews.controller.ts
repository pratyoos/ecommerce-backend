import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Review from '../models/reviews.model';
import Product from '../models/products.model';
import { AuthenticatedRequest, CreateReviewBody } from '../types/index';

// Create a review
const createReview = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { productId, stars, description } = req.body as CreateReviewBody;

    if (!productId || !stars || !description) {
      res.status(400).json({ message: 'Product ID, stars, and description are required.' });
      return;
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      res.status(400).json({ message: 'Invalid product ID format.' });
      return;
    }

    console.log('Received productId:', productId);

    const productExists = await Product.findById(productId);
    console.log('Product found:', productExists);

    if (!productExists) {
      res.status(404).json({ message: `Product not found for ID: ${productId}` });
      return;
    }

    const review = new Review({
      product: productId,
      user: req.user?._id,
      stars,
      description,
    });

    await review.save();
    console.log('Review saved:', review);

    res.status(201).json(review);
  } catch (error: any) {
    console.error('Error creating review:', error.message);
    res.status(500).json({ message: 'Failed to create review.', error: error.message });
  }
};

// Get all reviews
const getAllReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const reviews = await Review.find()
      .populate('product', 'name')
      .populate('user', 'name');

    res.status(200).json(reviews);
  } catch (error: any) {
    console.error('Error fetching all reviews:', error.message);
    res.status(500).json({ message: 'Failed to fetch reviews.', error: error.message });
  }
};

// Get all reviews for a specific product
const getReviewsByProduct = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const { id: productId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      res.status(400).json({ message: 'Invalid product ID format.' });
      return;
    }

    console.log('Fetching reviews for product ID:', productId);

    const reviews = await Review.find({ product: productId }).populate('user', 'name');
    console.log('Reviews found:', reviews.length);

    res.status(200).json(reviews);
  } catch (error: any) {
    console.error('Error fetching product reviews:', error.message);
    res.status(500).json({ message: 'Failed to fetch reviews for product.', error: error.message });
  }
};

// Delete a review
const deleteReview = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const review = await Review.findOne({
      _id: req.params.id,
      user: req.user?._id,
    });

    if (!review) {
      res.status(404).json({
        message: 'Review not found or you do not have permission to delete it.',
      });
      return;
    }

    await review.deleteOne();
    res.status(200).json({ message: 'Review deleted successfully.' });
  } catch (error: any) {
    console.error('Error deleting review:', error.message);
    res.status(500).json({ message: 'Failed to delete review.', error: error.message });
  }
};

export {
  createReview,
  getAllReviews,
  getReviewsByProduct,
  deleteReview,
};
