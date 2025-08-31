import { Request, Response } from 'express';
import getDataUri from "../utils/datauri";
import { uploadFile, deleteFile } from "../utils/uploadFile";
import Gallery from "../models/gallery.model";
import { MulterFile, DeleteGalleryImageBody } from '../types/index';

export const uploadGalleryImage = async (req: Request, res: Response): Promise<void> => {
  try {
    const imageFile = (req as any).file as MulterFile;
    if (!imageFile) {
      res.status(400).json({ message: 'Image is required' });
      return;
    }

    const fileUri = getDataUri(imageFile);
    const uploadedFile = await uploadFile(
      fileUri,
      `gallery-image-${Date.now()}-${imageFile.originalname}`,
      "gallery-images"
    );
    if (!uploadedFile) {
      res.status(500).json({ message: 'Failed to upload image' });
      return;
    }
    const galleryImage = {
      fileId: uploadedFile.fileId,
      name: uploadedFile.name,
      url: uploadedFile.url,
      thumbnailUrl: uploadedFile.thumbnailUrl
    };

    const newGalleryImage = new Gallery(galleryImage);
    await newGalleryImage.save();
    res.status(201).json(newGalleryImage);
  } catch (error: any) {
    res.status(500).json({ message: 'Gallery image cannot be created', error: error.message });
  }
};

export const deleteGalleryImage = async (req: Request<{}, {}, DeleteGalleryImageBody>, res: Response): Promise<void> => {
  try {
    const { fileId } = req.body;
    const galleryImage = await Gallery.findOne({ fileId });
    if (!galleryImage) {
      res.status(404).json({ message: 'Gallery image not found' });
      return;
    }

    await deleteFile(fileId);
    await Gallery.deleteOne({ fileId });

    res.status(200).json({ message: 'Gallery image deleted successfully!' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting gallery image', error: error.message });
  }
};

export const getAllGalleryImages = async (req: Request, res: Response): Promise<void> => {
  try {
    const galleryImages = await Gallery.find();
    res.status(200).json(galleryImages);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching gallery images', error: error.message });
  }
};

export const getGalleryImageById = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const galleryImage = await Gallery.findById(id);
    if (!galleryImage) {
      res.status(404).json({ message: 'Gallery image not found' });
      return;
    }
    res.status(200).json(galleryImage);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching gallery image', error: error.message });
  }
};

export const updateGalleryImage = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const imageFile = (req as any).file as MulterFile;
    if (!imageFile) {
      res.status(400).json({ message: 'Image is required' });
      return;
    }
    const galleryImage = await Gallery.findById(id);
    if (!galleryImage) {
      res.status(404).json({ message: 'Gallery image not found' });
      return;
    }
    // Delete the old file from storage
    if (galleryImage.fileId) {
      await deleteFile(galleryImage.fileId);
    }

    const fileUri = getDataUri(imageFile);
    const uploadedFile = await uploadFile(
      fileUri,
      `gallery-image-${Date.now()}-${imageFile.originalname}`,
      "gallery-images"
    );
    if (!uploadedFile) {
      res.status(500).json({ message: 'Failed to upload image' });
      return;
    }
    const updatedGalleryImage = await Gallery.findByIdAndUpdate(
      id,
      {
        fileId: uploadedFile.fileId,
        name: uploadedFile.name,
        url: uploadedFile.url,
        thumbnailUrl: uploadedFile.thumbnailUrl
      },
      { new: true }
    );
    if (!updatedGalleryImage) {
      res.status(404).json({ message: 'Gallery image not found' });
      return;
    }

    res.status(200).json(updatedGalleryImage);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating gallery image', error: error.message });
  }
};
