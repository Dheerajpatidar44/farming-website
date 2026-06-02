import ImageKit from "@imagekit/nodejs";

const requiredKeys = ["IMAGEKIT_PRIVATE_KEY"];

const hasRequiredImageKitConfig = requiredKeys.every((key) => Boolean(process.env[key]));

const imagekit = hasRequiredImageKitConfig
  ? new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  })
  : null;

export { imagekit, hasRequiredImageKitConfig };
