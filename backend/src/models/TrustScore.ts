import mongoose, { Schema, Document } from 'mongoose';

export interface ITrustScore extends Document {
  certId: string;
  issuerReputation: number;
  verificationCount: number;
  ageScore: number;
  finalScore: number;
  updatedAt: Date;
}

const TrustScoreSchema: Schema = new Schema({
  certId: { type: String, required: true, unique: true, lowercase: true },
  issuerReputation: { type: Number, default: 0 },
  verificationCount: { type: Number, default: 0 },
  ageScore: { type: Number, default: 0 },
  finalScore: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model<ITrustScore>('TrustScore', TrustScoreSchema);
