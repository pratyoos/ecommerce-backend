import express from 'express';
import { createReview, getReviewsByProduct, deleteReview, getAllReviews } from "../controllers/reviews.controller";
import { isAdmin, isAuthenticated } from "../middlewares/auth";

const router = express.Router();

router.post('/', isAuthenticated, createReview); // Create a new review
router.get('/', isAdmin, getAllReviews); // Get all reviews
router.get('/:id', isAuthenticated, getReviewsByProduct); // Get all reviews for a product
router.delete('/:id', isAuthenticated, deleteReview); // Delete a review by ID

export default router;
