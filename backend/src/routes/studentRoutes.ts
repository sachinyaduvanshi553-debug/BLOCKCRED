import express from 'express';
import { getStudentCertificates } from '../controllers/studentController.js';
import { authWallet, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/my-certificates', authWallet, authorize(['student']), getStudentCertificates);

export default router;
