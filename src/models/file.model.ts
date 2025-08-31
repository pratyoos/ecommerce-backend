import { Schema } from "mongoose";
import { IFile } from '../types/index';

export const FileSchema = new Schema<IFile>({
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
});
