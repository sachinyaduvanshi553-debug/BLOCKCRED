import { getContract } from '../services/blockchainService.js';
import Certificate from '../models/Certificate.js';
import mongoose from 'mongoose';

export const startIndexer = () => {
  const contract = getContract();

  console.log('🚀 Indexer started: Listening for blockchain events...');

  contract.on('CertificateIssued', async (hash, student, issuer, event) => {
    console.log(`📜 Event: CertificateIssued | Hash: ${hash}`);
    try {
      const existing = await Certificate.findOne({ certId: hash });
      if (!existing) {
        // In a real production app, we would fetch ipfsCID from the contract or a queue
        // For this indexing layer, we assume the backend already created a partial record
        await Certificate.findOneAndUpdate(
          { certId: hash },
          { 
            status: 'Active',
            studentAddress: student.toLowerCase(),
            issuerAddress: issuer.toLowerCase(),
            txHash: event.log.transactionHash
          },
          { upsert: true }
        );
      }
    } catch (err) {
      console.error('Indexer Error (CertificateIssued):', err);
    }
  });

  contract.on('CertificateRevoked', async (hash) => {
    console.log(`🚫 Event: CertificateRevoked | Hash: ${hash}`);
    try {
      await Certificate.findOneAndUpdate(
        { certId: hash },
        { status: 'Revoked' }
      );
    } catch (err) {
      console.error('Indexer Error (CertificateRevoked):', err);
    }
  });
};
