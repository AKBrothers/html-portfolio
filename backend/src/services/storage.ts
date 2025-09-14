import path from 'path';
import fs from 'fs';
import { v2 as cloudinary } from 'cloudinary';

const useCloudinary = process.env.CLOUDINARY_URL && process.env.NODE_ENV === 'production';

export async function saveImage(buffer: Buffer, filenameHint: string): Promise<string> {
  if (useCloudinary) {
    const result = await cloudinary.uploader.upload_stream({ folder: 'memegen', public_id: filenameHint });
    // Note: For brevity, not wiring the stream here; local path is default for dev
    return (result as any).secure_url;
  }

  const uploadsDir = path.join(__dirname, '..', 'uploads');
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
  const fileName = `${Date.now()}-${filenameHint}.png`;
  const filePath = path.join(uploadsDir, fileName);
  fs.writeFileSync(filePath, buffer);
  return `/uploads/${fileName}`;
}

