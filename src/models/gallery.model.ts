import mongoose, { Schema } from "mongoose";
import { IGallery } from '../types/index';

const GallerySchema = new Schema<IGallery>({
  fileId: {
    type: String,
  },
  name: {
    type: String,
  },
  url: {
    type: String,
    required: true,
  },
  thumbnailUrl: {
    type: String,
  },

}, {
  timestamps: true,
});

const Gallery = mongoose.model<IGallery>("Gallery", GallerySchema);
export default Gallery;
