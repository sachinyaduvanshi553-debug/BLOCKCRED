import mongoose, { Schema, Document } from 'mongoose';

export interface IVerificationLog extends Document {
  certId: string;
  verifierAddress: string;
  result: 'Valid' | 'Fake' | 'Revoked';
  timestamp: Date;
}

const VerificationLogSchema: Schema = new Schema({
  certId: { type: String, required: true, lowercase: true },
  verifierAddress: { type: String, required: true, lowercase: true },
  result: { type: String, enum: ['Valid', 'Fake', 'Revoked'], required: true },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model<IVerificationLog>('VerificationLog', VerificationLogSchema);
