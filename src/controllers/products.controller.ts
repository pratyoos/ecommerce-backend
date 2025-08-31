import { Request, Response } from 'express';
import Product from "../models/products.model";
import getDataUri from "../utils/datauri";
import { uploadFile, bulkDeleteFiles } from "../utils/uploadFile";
import { PaginationQuery, CreateProductBody, UpdateProductBody, MulterFile } from '../types/index';

const uploadImages = async (files: MulterFile[]): Promise<any[]> => {
  if (!files || files.length === 0) return [];

  const uploadPromises = files.map(async (file) => {
    const fileUri = getDataUri(file);
    return await uploadFile(
      fileUri,
      `product-image-${Date.now()}-${file.originalname}`,
      "product-images"
    );
  });

  const uploadedImages = await Promise.all(uploadPromises);
  if (uploadedImages.some(img => !img)) {
    throw new Error("Failed to upload some images");
  }
  return uploadedImages;
};

const getAllProducts = async (req: Request<{}, {}, {}, PaginationQuery>, res: Response): Promise<void> => {
  try {
    const { page = 1, limit = 10, category, search } = req.query;
    const filter: any = {};

    if (category) filter.category = category;
    if (search) filter.name = { $regex: search, $options: "i" };

    const products = await Product.find(filter)
      .populate({
        path: "reviews",
        populate: { path: "user", select: "name" }
      })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit))
      .lean();

    const total = await Product.countDocuments(filter);

    res.status(200).json({
      products,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error: any) {
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
};

const getProductById = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id)
      .populate({
        path: "reviews",
        populate: { path: "user", select: "name" }
      })
      .lean();

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.status(200).json(product);
  } catch (error: any) {
    res.status(500).json({ message: "Failed to fetch product", error: error.message });
  }
};

const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description, category, price, quantity } = req.body as CreateProductBody;
    const files = (req as any).files as MulterFile[];

    if (!name || !description || !category || !price || !quantity) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    if (!files || files.length === 0) {
      res.status(400).json({ message: "At least one image is required" });
      return;
    }

    const images = await uploadImages(files);

    const product = new Product({
      name,
      description,
      category,
      price,
      quantity,
      images
    });

    await product.save();
    res.status(201).json(product);
  } catch (error: any) {
    res.status(500).json({ message: "Product cannot be created", error: error.message });
  }
};

const updateProduct = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const productID = req.params.id;
    if (!productID) {
      res.status(400).json({ message: "Product ID is required" });
      return;
    }

    const { name, description, category, price, quantity } = req.body as UpdateProductBody;
    const imageFiles = (req as any).files as MulterFile[];

    const product = await Product.findById(productID);
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    // If new images are provided, delete old ones and upload new
    if (imageFiles && imageFiles.length > 0) {
      const fileIdsToDelete = product.images.map(img => img.fileId).filter(Boolean) as string[];
      await bulkDeleteFiles(fileIdsToDelete);
      product.images = await uploadImages(imageFiles);
    }

    // Update only provided fields
    if (name) product.name = name;
    if (description) product.description = description;
    if (category) product.category = category;
    if (price) product.price = price;
    if (quantity) product.quantity = quantity;

    await product.save();
    res.status(200).json(product);
  } catch (error: any) {
    res.status(500).json({ message: "Product update failed", error: error.message });
  }
};

const deleteProduct = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const id = req.params.id;
    if (!id) {
      res.status(400).json({ message: "Product ID is required" });
      return;
    }

    const product = await Product.findById(id);
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    try {
      const fileIds = product.images.map(image => image.fileId).filter(Boolean) as string[];
      await bulkDeleteFiles(fileIds);
    } catch (deleteError: any) {
      console.error("Image deletion failed:", deleteError.message);
    }

    await product.deleteOne();
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
};

export {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
