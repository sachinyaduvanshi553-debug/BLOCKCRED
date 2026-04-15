import { ethers } from 'ethers';

export const connectWallet = async () => {
  if (typeof window !== 'undefined' && (window as any).ethereum) {
    try {
      const provider = new ethers.BrowserProvider((window as any).ethereum);
      const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
      const signer = await provider.getSigner();
      return { address: accounts[0], signer, provider };
    } catch (error) {
      console.error('Wallet connection error:', error);
      return null;
    }
  } else {
    alert('Please install MetaMask');
    return null;
  }
};

export const shortenAddress = (address: string) => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};
