import express from 'express';
import { deleteGalleryImage, getAllGalleryImages, getGalleryImageById, uploadGalleryImage, updateGalleryImage } from "../controllers/gallery.controller";
import { isAdmin } from '../middlewares/auth';
import singleUpload from '../middlewares/multer';
import { uploadErrorHandler } from '../middlewares/uploadErrorHandler';

const router = express.Router();

// Route to upload a new gallery image
router.post('/upload', isAdmin, singleUpload, uploadGalleryImage, uploadErrorHandler);
// Route to delete a gallery image
router.delete('/delete', isAdmin, deleteGalleryImage);
// Route to get all gallery images
router.get('/', getAllGalleryImages);
// Route to get a gallery image by ID
router.get('/:id', getGalleryImageById);
// Route to update a gallery image
router.put('/:id', isAdmin, singleUpload, updateGalleryImage, uploadErrorHandler);

export default router;
