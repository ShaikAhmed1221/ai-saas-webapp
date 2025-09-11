const cloudinary = require("cloudinary").v2;

const connectCloudinary = () => {
  return new Promise((resolve, reject) => {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    if (
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
    ) {
      console.log("Cloudinary config set successfully");
      resolve();
    } else {
      reject(new Error("Cloudinary configuration variables missing"));
    }
  });
};

module.exports = connectCloudinary;
