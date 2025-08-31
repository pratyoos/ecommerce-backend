import { Request, Response, NextFunction } from 'express';
import Product from "../models/products.model";
import { deleteFile } from "../utils/uploadFile";
import { DeleteImageBody } from '../types/index';

export const deleteImage = async (req: Request<{}, {}, DeleteImageBody>, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { productId, fileId } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      res.status(404).json({ message: 'Product not found to delete its images!' });
      return;
    }
    const imageExists = product.images.some(image => image.fileId === fileId);
    if (!imageExists) {
      res.status(404).json({ message: 'Image with that file ID not found in product!' });
      return;
    } else {
      await deleteFile(fileId);
      product.images = product.images.filter(image => image.fileId !== fileId);
      await product.save();
      res.status(200).json({ message: 'Image deleted successfully!' });
    }
  } catch (error) {
    next(error);
  }
};
