import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import { EnvironmentVariables } from '../types/index';

const myEnv = dotenv.config();
dotenvExpand.expand(myEnv);

// Create an env object from process.env dynamically
export const env: EnvironmentVariables = new Proxy({} as EnvironmentVariables, {
  get: (_, prop: string) => process.env[prop] as string
});