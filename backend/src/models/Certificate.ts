import mongoose, { Schema, Document } from 'mongoose';

export interface ICertificate extends Document {
  certId: string; // The SHA-256 Hash
  studentAddress: string;
  issuerAddress: string;
  ipfsCID: string;
  status: 'Active' | 'Revoked';
  metadata: any;
  txHash: string;
  createdAt: Date;
}

const CertificateSchema: Schema = new Schema({
  certId: { type: String, required: true, unique: true, lowercase: true },
  studentAddress: { type: String, required: true, lowercase: true },
  issuerAddress: { type: String, required: true, lowercase: true },
  ipfsCID: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Revoked'], default: 'Active' },
  metadata: { type: Schema.Types.Mixed },
  txHash: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<ICertificate>('Certificate', CertificateSchema);
