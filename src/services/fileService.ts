import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

const s3 = new AWS.S3({
  accessKeyId: 'your-access-key-id',
  secretAccessKey: 'your-secret-access-key',
  region: 'your-region'
});

// File upload service with S3 support
export const fileService = {
  upload: multer({
    storage: multerS3({
      s3,
      bucket: 'your-s3-bucket-name',
      acl: 'public-read',
      key: (req, file, cb) => {
        cb(null, `uploads/${Date.now().toString()}-${file.originalname}`);
      }
    })
  })
};