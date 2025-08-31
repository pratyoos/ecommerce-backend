import ik from "../config/imagekit";
import { UploadedFile } from '../types/index';

/**
 * Uploads a file to a specified folder using ImageKit.
 *
 * @param {string|Buffer} file - The file to be uploaded. It can be a base64 string, URL, or file buffer.
 * @param {string} fileName - The name to be assigned to the uploaded file.
 * @param {string} folder - The folder path where the file should be uploaded.
 * @returns {Promise<UploadedFile>} - A promise that resolves with the result of the upload or rejects with an error message.
 */
const uploadFile = (file: string | Buffer, fileName: string, folder: string): Promise<UploadedFile> => {
  return new Promise((resolve, reject) => {
    ik.upload(
      {
        file,
        fileName,
        folder: folder,
      },
      (err, result) => {
        if (err) {
          return reject(err.message);
        } else {
          return resolve(result as UploadedFile);
        }
      }
    );
  });
};

/**
 * Deletes a file using the provided file ID.
 *
 * @param {string} fileId - The ID of the file to be deleted.
 * @returns {Promise<any>} A promise that resolves with the result of the deletion or rejects with an error message.
 */
const deleteFile = (fileId: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    ik.deleteFile(fileId, (err, result) => {
      if (err) {
        console.error("Error deleting file:", err);
        return reject(err.message);
      } else {
        return resolve(result);
      }
    });
  });
};

/**
 * Deletes multiple files in bulk using their file IDs.
 *
 * @param {Array<string>} fileIds - An array of file IDs to be deleted.
 * @returns {Promise<any>} A promise that resolves with the result of the deletion operation or rejects with an error message.
 */
const bulkDeleteFiles = (fileIds: string[]): Promise<any> => {
  return new Promise((resolve, reject) => {
    ik.bulkDeleteFiles(fileIds, (err, result) => {
      if (err) {
        return reject(err.message);
      } else {
        return resolve(result);
      }
    });
  });
};

export {
  uploadFile,
  deleteFile,
  bulkDeleteFiles,
};
