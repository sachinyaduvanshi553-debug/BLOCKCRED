import axios from 'axios';
import FormData from 'form-data';
import * as dotenv from 'dotenv';

dotenv.config();

const PINATA_API_URL = 'https://api.pinata.cloud/pinning/pinFileToIPFS';
const API_KEY = process.env.PINATA_API_KEY;
const API_SECRET = process.env.PINATA_SECRET;

export const uploadToIPFS = async (fileBuffer: Buffer, fileName: string) => {
  if (!API_KEY || !API_SECRET) {
    throw new Error('Pinata API credentials not configured');
  }

  const formData = new FormData();
  formData.append('file', fileBuffer, { filename: fileName });

  const response = await axios.post(PINATA_API_URL, formData, {
    headers: {
      ...formData.getHeaders(),
      pinata_api_key: API_KEY,
      pinata_secret_api_key: API_SECRET,
    },
    maxContentLength: Infinity,
    maxBodyLength: Infinity,
  });

  return response.data.IpfsHash;
};

export const getIPFSUrl = (cid: string) => `https://gateway.pinata.cloud/ipfs/${cid}`;
