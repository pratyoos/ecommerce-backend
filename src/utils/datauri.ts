import DataUriParser from "datauri/parser";
import { extname } from "path";
import { MulterFile } from '../types/index';

const getDataUri = (file: MulterFile): string => {
  const parser = new DataUriParser();
  const extName = extname(file.originalname).toString();
  const result = parser.format(extName, file.buffer);
  return typeof result === 'string' ? result : (result.content || '');
};

export default getDataUri;
