import { Router } from 'express';
import multer from 'multer';
import { requireAuth } from '../../middleware/auth';
import { listMemes, getMeme, createMeme, renderMeme, deleteMeme } from '../../controllers/meme.controller';

const router = Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/', listMemes);
router.get('/:id', getMeme);
router.post('/', requireAuth, createMeme);
router.post('/:id/render', requireAuth, upload.single('image'), renderMeme);
router.delete('/:id', requireAuth, deleteMeme);

export default router;

