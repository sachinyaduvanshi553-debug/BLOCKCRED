import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  walletAddress: string;
  role: 'issuer' | 'student' | 'verifier' | 'admin';
  isVerifiedIssuer: boolean;
  name?: string;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  walletAddress: { type: String, required: true, unique: true, lowercase: true },
  role: { type: String, enum: ['issuer', 'student', 'verifier', 'admin'], default: 'student' },
  isVerifiedIssuer: { type: Boolean, default: false },
  name: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IUser>('User', UserSchema);
