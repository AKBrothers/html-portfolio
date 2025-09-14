import { Request, Response } from 'express';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import Meme from '../models/Meme';
import Template from '../models/Template';
import { AuthRequest } from '../middleware/auth';

export async function listMemes(req: AuthRequest, res: Response) {
  const ownerFilter = req.query.mine === '1' && req.userId ? { ownerId: req.userId } : {};
  const memes = await Meme.find(ownerFilter).sort({ createdAt: -1 }).limit(100);
  return res.json({ memes });
}

export async function getMeme(req: Request, res: Response) {
  const meme = await Meme.findById(req.params.id);
  if (!meme) return res.status(404).json({ message: 'Not found' });
  return res.json({ meme });
}

export async function createMeme(req: AuthRequest, res: Response) {
  try {
    const { json, width, height, title, templateId } = req.body as any;
    if (!json || !width || !height) return res.status(400).json({ message: 'Missing fields' });
    const ownerId = req.userId!;

    const meme = await Meme.create({ json, width, height, title, templateId, ownerId });
    return res.status(201).json({ meme });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create meme', error: (error as Error).message });
  }
}

export async function renderMeme(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const meme = await Meme.findById(id);
    if (!meme) return res.status(404).json({ message: 'Not found' });

    // For MVP, accept a PNG buffer from client (already rasterized), or future: server-side render
    if (!req.file) return res.status(400).json({ message: 'Missing image upload' });

    const uploadsDir = path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

    const filePath = path.join(uploadsDir, `${meme._id}-${Date.now()}.png`);
    await sharp(req.file.buffer).png({ quality: 90 }).toFile(filePath);
    meme.imageUrl = `/uploads/${path.basename(filePath)}`;
    await meme.save();
    return res.json({ meme });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to render meme', error: (error as Error).message });
  }
}

export async function deleteMeme(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const meme = await Meme.findOne({ _id: id, ownerId: req.userId });
  if (!meme) return res.status(404).json({ message: 'Not found' });
  await meme.deleteOne();
  return res.status(204).send();
}

