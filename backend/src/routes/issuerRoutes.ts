import express from 'express';
import multer from 'multer';
import { issueCertificate, getIssuerCertificates } from '../controllers/issuerController.js';
import { authWallet, authorize } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/issue', authWallet, authorize(['issuer', 'admin']), upload.single('file'), issueCertificate);
router.get('/my-certificates', authWallet, authorize(['issuer', 'admin']), getIssuerCertificates);

export default router;
