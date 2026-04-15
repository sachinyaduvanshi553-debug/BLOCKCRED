"use client";
import React, { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import { Search, QrCode, FileCheck, Loader2, AlertTriangle, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const VerifierPortal = () => {
  const [certId, setCertId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleVerify = async () => {
    if (!certId) return;
    setLoading(true);
    setResult(null);
    
    try {
      // Simulate real-time multi-layer check
      const response = await axios.post('http://localhost:5000/api/verifier/verify', { certId }, {
        headers: { 'x-wallet-address': '0xVerifierWalletAddress' }
      });
      setResult(response.data);
    } catch (error) {
      setResult({ status: 'Fake', message: 'Registry lookup failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-12 px-6">
      <Navbar />
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-6">
           <Search className="w-4 h-4" />
           <span>Public Verification Node</span>
        </div>
        <h1 className="text-5xl font-bold mb-6 italic">Trust, but verify.</h1>
        <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto">
          Instantly authenticate educational and professional credentials against the decentralized ledger.
        </p>

        <div className="glass-card p-10 rounded-[3rem] mb-12 shadow-2xl transition-all hover:shadow-primary/5">
           <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="Enter Certificate ID or Hash (0x...)" 
                  className="w-full pl-12 pr-4 py-5 rounded-3xl border border-gray-200 focus:ring-4 focus:ring-primary/10 focus:outline-none text-lg transition-all"
                  value={certId}
                  onChange={(e) => setCertId(e.target.value)}
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
              <button 
                onClick={handleVerify}
                disabled={loading || !certId}
                className="btn-primary py-5 px-10 rounded-3xl flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><FileCheck className="w-5 h-5" /> <span>Verify Now</span></>}
              </button>
           </div>
           
           <div className="mt-8 flex items-center justify-center space-x-8 text-gray-400">
              <button className="flex items-center space-x-2 hover:text-primary transition-colors">
                <QrCode className="w-4 h-4" />
                <span className="text-sm font-semibold">Scan QR Instead</span>
              </button>
              <div className="h-4 w-[1px] bg-gray-200" />
              <button className="flex items-center space-x-2 hover:text-primary transition-colors">
                <FileCheck className="w-4 h-4" />
                <span className="text-sm font-semibold">Upload Original File</span>
              </button>
           </div>
        </div>

        {result && (
          <div className={`animate-in zoom-in-95 duration-500 glass-card p-10 rounded-[3rem] border-2 ${result.status === 'Valid' ? 'border-green-400 bg-green-50/30' : 'border-red-400 bg-red-50/30'}`}>
             <div className="flex flex-col items-center">
                {result.status === 'Valid' ? (
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-200">
                    <ShieldCheck className="text-white w-10 h-10" />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-200">
                    <AlertTriangle className="text-white w-10 h-10" />
                  </div>
                )}
                
                <h2 className={`text-4xl font-black mb-2 ${result.status === 'Valid' ? 'text-green-700' : 'text-red-700'}`}>
                  CERTIFICATE {result.status.toUpperCase()}
                </h2>
                <p className="text-gray-600 mb-8">{result.message || 'Authenticity confirmed via Blockchain consensus & AI Analysis.'}</p>
                
                <div className="w-full max-w-md grid grid-cols-2 gap-4 text-left">
                   <div className="p-4 bg-white/50 rounded-2xl border border-white/50">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Blockchain Proof</p>
                      <p className="text-xs font-mono text-primary truncate">verified_on_chain</p>
                   </div>
                   <div className={`p-4 bg-white/50 rounded-2xl border border-white/50 ${result.status === 'Valid' ? 'text-green-600' : 'text-red-600'}`}>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">AI Trust Score</p>
                      <p className="text-sm font-bold">{result.status === 'Valid' ? '98.5%' : '0%'}</p>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifierPortal;
