import { Response } from 'express';
import Certificate from '../models/Certificate.js';

export const getStudentCertificates = async (req: any, res: Response) => {
  try {
    const certs = await Certificate.find({ studentAddress: req.user.walletAddress.toLowerCase() });
    res.json(certs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
