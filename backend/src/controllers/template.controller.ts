import { Request, Response } from 'express';
import Template from '../models/Template';

export async function listTemplates(_req: Request, res: Response) {
  const templates = await Template.find({}).sort({ createdAt: -1 }).limit(200);
  return res.json({ templates });
}

export async function getTemplate(req: Request, res: Response) {
  const template = await Template.findById(req.params.id);
  if (!template) return res.status(404).json({ message: 'Not found' });
  return res.json({ template });
}

