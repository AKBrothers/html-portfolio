import { Router } from 'express';
import { handleSignup, handleLogin, handleGoogleOAuth } from '../../controllers/auth.controller';

const router = Router();

router.post('/signup', handleSignup);
router.post('/login', handleLogin);
router.post('/google', handleGoogleOAuth);

export default router;

