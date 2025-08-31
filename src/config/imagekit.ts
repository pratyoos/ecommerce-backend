import ImageKit from "imagekit";
import { env } from "./env";

const ik = new ImageKit({
  urlEndpoint: env.IMAGE_KIT_ENDPOINT,
  publicKey: env.IMAGE_KIT_PUBLIC_KEY,
  privateKey: env.IMAGE_KIT_PRIVATE_KEY,
});

export default ik;
