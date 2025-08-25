import sharp from 'sharp';

export const resizeImage = (buffer: Buffer, width: number, height: number) => {
  return sharp(buffer).resize(width, height).toBuffer();
};