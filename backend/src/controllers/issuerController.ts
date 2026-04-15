import { Response } from 'express';
import { getHash, encryptFile, generateFileKey } from '../services/cryptoService.js';
import { uploadToIPFS } from '../services/ipfsService.js';
import { issueCertificateOnChain } from '../services/blockchainService.js';
import Certificate from '../models/Certificate.js';

export const issueCertificate = async (req: any, res: Response) => {
  try {
    const { studentAddress, metadata } = req.body;
    const file = req.file; // Using multer in routes

    if (!file) return res.status(400).json({ error: 'No certificate file uploaded' });

    // 1. Hash and Encrypt
    const fileBuffer = file.buffer;
    const certHash = getHash(fileBuffer);
    const fileKey = generateFileKey();
    const encryptedBuffer = encryptFile(fileBuffer, fileKey);

    // 2. Upload to IPFS
    const cid = await uploadToIPFS(encryptedBuffer, `${certHash}.enc`);

    // 3. Store on Blockchain
    const receipt = await issueCertificateOnChain(studentAddress, certHash, cid);

    // 4. Save to Database
    const certificate = await Certificate.create({
      certId: certHash,
      studentAddress: studentAddress.toLowerCase(),
      issuerAddress: req.user.walletAddress,
      ipfsCID: cid,
      metadata: JSON.parse(metadata || '{}'),
      txHash: receipt.hash,
      status: 'Active'
    });

    res.status(201).json({ 
      message: 'Certificate issued successfully', 
      certId: certHash, 
      txHash: receipt.hash,
      fileKey: fileKey.toString('hex') // In production, we'd encrypt this for the student
    });
  } catch (error: any) {
    console.error('Issue Error:', error);
    res.status(500).json({ error: error.message });
  }
};

export const getIssuerCertificates = async (req: any, res: Response) => {
  const certs = await Certificate.find({ issuerAddress: req.user.walletAddress });
  res.json(certs);
};
