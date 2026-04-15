import { ethers } from 'ethers';
import * as dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY as string, provider);

const contractABI = JSON.parse(fs.readFileSync(path.resolve('../blockchain/artifacts/contracts/BlockCred.sol/BlockCred.json'), 'utf8')).abi;
const contractAddress = process.env.CONTRACT_ADDRESS as string;

const contract = new ethers.Contract(contractAddress, contractABI, wallet);

export const issueCertificateOnChain = async (studentAddress: string, hash: string, ipfsCID: string) => {
  const tx = await contract.issueCertificate(studentAddress, ethers.hexlify(ethers.toUtf8Bytes(hash)), ipfsCID);
  return await tx.wait();
};

export const verifyCertificateOnChain = async (hash: string) => {
  return await contract.verifyCertificate(ethers.hexlify(ethers.toUtf8Bytes(hash)));
};

export const revokeCertificateOnChain = async (hash: string) => {
  const tx = await contract.revokeCertificate(ethers.hexlify(ethers.toUtf8Bytes(hash)));
  return await tx.wait();
};

export const getContract = () => contract;
export const getProvider = () => provider;
