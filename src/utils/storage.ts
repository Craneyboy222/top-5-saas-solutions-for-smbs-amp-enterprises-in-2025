import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFileToS3 = (bucket: string, key: string, body: Buffer) => {
  return s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
};

export const getFileFromS3 = (bucket: string, key: string) => {
  return s3.getObject({ Bucket: bucket, Key: key }).promise();
};