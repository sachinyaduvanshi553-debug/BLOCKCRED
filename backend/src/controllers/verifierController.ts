import { Request, Response } from 'express';
import { verifyCertificateOnChain } from '../services/blockchainService.js';
import { getHash } from '../services/cryptoService.js';
import Certificate from '../models/Certificate.js';
import VerificationLog from '../models/VerificationLog.js';

export const verifyCertificate = async (req: any, res: Response) => {
  try {
    const { certId } = req.body;
    const file = req.file;

    // 1. Check Blockchain Status
    const isValidOnChain = await verifyCertificateOnChain(certId);
    
    // 2. Fetch Metadata from DB
    const certData = await Certificate.findOne({ certId: certId.toLowerCase() });
    
    if (!certData) {
      return res.status(404).json({ status: 'Fake', message: 'Certificate not found in registry' });
    }

    let status: 'Valid' | 'Fake' | 'Revoked' = 'Valid';

    if (!isValidOnChain) {
      status = certData.status === 'Revoked' ? 'Revoked' : 'Fake';
    }

    // 3. Hash verification (if file provided)
    if (file) {
      const computedHash = getHash(file.buffer);
      if (computedHash !== certId.toLowerCase()) {
        status = 'Fake';
      }
    }

    // 4. Log Verification
    await VerificationLog.create({
      certId: certId,
      verifierAddress: req.user.walletAddress,
      result: status
    });

    res.json({
      status,
      details: {
        issuer: certData.issuerAddress,
        issuedAt: certData.createdAt,
        student: certData.studentAddress,
        blockchainStatus: isValidOnChain ? 'Active' : 'Unverified/Revoked'
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
