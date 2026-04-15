import { Request, Response, NextFunction } from 'express';
import User from '../models/User.js';

export const authWallet = async (req: any, res: Response, next: NextFunction) => {
  const walletAddress = req.headers['x-wallet-address'] as string;

  if (!walletAddress) {
    return res.status(401).json({ error: 'Wallet address required in headers' });
  }

  let user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });
  
  if (!user) {
    // Auto-create user as student if not exists
    user = await User.create({ walletAddress: walletAddress.toLowerCase(), role: 'student' });
  }

  req.user = user;
  next();
};

export const authorize = (roles: string[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Unauthorized: insufficient permissions' });
    }
    next();
  };
};
