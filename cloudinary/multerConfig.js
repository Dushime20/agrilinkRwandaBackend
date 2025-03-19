import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from './cloudinaryConfig.js';

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'agrli-app', // Optional: specify the folder name in Cloudinary
    allowed_formats: ['jpg', 'png', 'jpeg'], // Optional: specify allowed formats
    public_id: (req, file) => 'sample-' + Date.now(), // Optional: customize the file name
  },
});

const upload = multer({ storage: storage });

export default upload;


// import multer from "multer";
// import { CloudinaryStorage } from "multer-storage-cloudinary";
// import cloudinary from "./cloudinaryConfig.js";

// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: async (req, file) => {
//     let folder = "chat_app"; // Cloudinary folder
//     let resourceType = "auto"; // Automatically detect type

//     // Handle different file types
//     if (file.mimetype.startsWith("image/")) {
//       resourceType = "image"; // Store as an image
//     } else if (file.mimetype.startsWith("audio/")) {
//       resourceType = "video"; // Cloudinary treats audio as "video"
//     } else if (file.mimetype.startsWith("video/")) {
//       resourceType = "video"; // Store as a video
//     }

//     return {
//       folder,
//       resource_type: resourceType, // Set appropriate type
//       public_id: `chat-${Date.now()}`, // Unique filename
//     };
//   },
// });

// const upload = multer({ storage: storage })

// export default upload;

