import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/products.controller';
import multipleUpload from '../middlewares/multipleMulter';
import { isAdmin } from '../middlewares/auth';
import { uploadErrorHandler } from '../middlewares/uploadErrorHandler';

const router = express.Router();

router.get('/', getAllProducts);

router.get('/:id', getProductById);

router.post('/', isAdmin, multipleUpload, createProduct, uploadErrorHandler);

router.put('/:id', isAdmin, multipleUpload, updateProduct, uploadErrorHandler);

router.delete('/:id', isAdmin, deleteProduct);

export default router;
