// import cloudinary from 'cloudinary'
// import dotenv from 'dotenv'
// import multer from 'multer'
// import { CloudinaryStorage } from 'multer-storage-cloudinary'

// dotenv.config()
// console.log("Cloudinary Config:", process.env.CLOUDINARY_CLOUD_NAME, process.env.CLOUDINARY_API_KEY, process.env.CLOUDINARY_API_SECRET);
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// })

// const storage=new CloudinaryStorage({
//   cloudinary,
//   params:{
//     folder:'products',
//     allowed_formats:['jpg','jpeg','png']
//   }
// })
// export const upload = multer({storage})
// export default cloudinary


import { v2 as cloudinary } from "cloudinary";
// import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from 'dotenv'

dotenv.config();
cloudinary.config({
  cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
  api_key:process.env.CLOUDINARY_API_KEY,
  api_secret:process.env.CLOUDINARY_API_SECRET
});

// export default cloudinary 
export {cloudinary}