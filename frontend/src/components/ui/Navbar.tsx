"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { connectWallet, shortenAddress } from '@/lib/web3';
import { Wallet, ShieldCheck, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [address, setAddress] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConnect = async () => {
    const data = await connectWallet();
    if (data) setAddress(data.address);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-primary p-2 rounded-lg">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-primary">BLOCKCRED</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link href="/verifier" className="text-gray-600 hover:text-primary transition-colors font-medium">Verify</Link>
          <Link href="/dashboard/student" className="text-gray-600 hover:text-primary transition-colors font-medium">Student</Link>
          <Link href="/dashboard/issuer" className="text-gray-600 hover:text-primary transition-colors font-medium">Issuer</Link>
          
          <button 
            onClick={handleConnect}
            className="btn-primary flex items-center space-x-2"
          >
            <Wallet className="w-4 h-4" />
            <span>{address ? shortenAddress(address) : 'Connect Wallet'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
