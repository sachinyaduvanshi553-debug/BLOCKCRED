"use client";
import React, { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import { FileBadge, Download, Share2, Shield, Star } from 'lucide-react';
import QRCode from 'qrcode.react';

const StudentDashboard = () => {
  const [showQR, setShowQR] = useState<string | null>(null);

  const certs = [
    { id: '0xHash1...', title: 'Blockchain Fundamentals', issuer: 'MetaMask Academy', date: '2024-03-15', score: 98 },
    { id: '0xHash2...', title: 'Advanced React Optimization', issuer: 'Frontend Masters', date: '2024-02-10', score: 92 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-12 px-6">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">My Credentials</h1>
            <p className="text-gray-500 mt-2">Managing your portable decentralized identity</p>
          </div>
          <div className="bg-primary/5 border border-primary/20 p-4 rounded-2xl flex items-center space-x-6">
             <div className="text-center">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Average Trust</p>
                <p className="text-2xl font-bold text-primary">95.4</p>
             </div>
             <div className="w-[1px] h-10 bg-gray-200" />
             <div className="text-center">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Global Rank</p>
                <p className="text-2xl font-bold text-primary">#142</p>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certs.map((cert) => (
            <div key={cert.id} className="glass-card p-8 rounded-3xl group hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-100 rounded-2xl">
                  <FileBadge className="w-8 h-8 text-primary" />
                </div>
                <div className="flex items-center space-x-1 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold border border-green-100">
                   <Shield className="w-3 h-3" />
                   <span>VERIFIED</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-2">{cert.title}</h3>
              <p className="text-gray-500 text-sm mb-6 flex items-center">
                 Issued by <span className="text-primary font-semibold ml-1">{cert.issuer}</span>
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="bg-gray-50 p-3 rounded-xl">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Issued Date</p>
                    <p className="text-sm font-semibold">{cert.date}</p>
                 </div>
                 <div className="bg-gray-50 p-3 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Trust Score</p>
                      <p className="text-sm font-semibold">{cert.score}%</p>
                    </div>
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                 </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 btn-primary py-3 rounded-xl flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
                <button 
                  onClick={() => setShowQR(cert.id)}
                  className="px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showQR && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md px-6" onClick={() => setShowQR(null)}>
           <div className="glass-card p-10 rounded-[3rem] text-center max-w-sm w-full" onClick={e => e.stopPropagation()}>
              <h2 className="text-2xl font-bold mb-6">Share Verification</h2>
              <div className="bg-white p-6 rounded-3xl shadow-inner mb-6 flex justify-center">
                 <QRCode value={`https://blockcred.app/verify/${showQR}`} size={200} />
              </div>
              <p className="text-gray-500 text-sm mb-8 italic">
                Scanning this QR will instantly prove the authenticity of your certificate using the Polygon blockchain.
              </p>
              <button 
                onClick={() => setShowQR(null)}
                className="w-full btn-primary py-4 rounded-2xl"
              >
                Close
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
