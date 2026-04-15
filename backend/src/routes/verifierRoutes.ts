import express from 'express';
import multer from 'multer';
import { verifyCertificate } from '../controllers/verifierController.js';
import { authWallet } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/verify', authWallet, upload.single('file'), verifyCertificate);

export default router;
