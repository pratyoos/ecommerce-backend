import express from 'express';
import { deleteImage } from '../controllers/file.controller';
import { isAdmin } from '../middlewares/auth';

const router = express.Router();

router.delete("/delete-image", isAdmin, deleteImage);

export default router;
