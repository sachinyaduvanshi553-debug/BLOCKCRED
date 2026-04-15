"use client";
import React, { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import { Upload, Plus, FileText, Send, CheckCircle } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';

const IssuerDashboard = () => {
  const [file, setFile] = useState<File | null>(null);
  const [studentAddress, setStudentAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const onDrop = (acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] },
    multiple: false
  });

  const handleIssue = async () => {
    if (!file || !studentAddress) return alert("Please provide file and student address");
    
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('studentAddress', studentAddress);
      
      const response = await axios.post('http://localhost:5000/api/issuer/issue', formData, {
        headers: { 
          'x-wallet-address': '0xIssuerWalletAddress', // Mock for now
          'Content-Type': 'multipart/form-data' 
        }
      });
      
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Issuance failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-12 px-6">
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Issuer Dashboard</h1>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="md:col-span-2 space-y-6">
            <div className="glass-card p-8 rounded-3xl">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <Plus className="w-5 h-5 mr-2 text-primary" /> Issue New Certificate
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Student Wallet Address</label>
                  <input 
                    type="text" 
                    placeholder="0x..." 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    value={studentAddress}
                    onChange={(e) => setStudentAddress(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">Certificate File (PDF/Image)</label>
                  <div 
                    {...getRootProps()} 
                    className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${isDragActive ? 'border-primary bg-blue-50' : 'border-gray-200 hover:border-primary'}`}
                  >
                    <input {...getInputProps()} />
                    <Upload className="w-10 h-10 text-gray-400 mx-auto mb-4" />
                    {file ? (
                      <p className="text-primary font-medium">{file.name}</p>
                    ) : (
                      <p className="text-gray-500 text-sm">Drag & drop certificate here, or click to select</p>
                    )}
                  </div>
                </div>

                <button 
                  onClick={handleIssue}
                  disabled={loading}
                  className="w-full btn-primary py-4 rounded-xl flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {loading ? 'Processing...' : <><Send className="w-4 h-4" /> <span>Issue on Blockchain</span></>}
                </button>
              </div>
            </div>
            
            {result && (
              <div className="bg-green-50 border border-green-200 p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center space-x-3 text-green-700 font-bold mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Success! Certificate Issued</span>
                </div>
                <p className="text-xs text-green-600 font-mono break-all">ID: {result.certId}</p>
                <div className="mt-4 flex space-x-4">
                   <button className="text-xs font-bold text-primary underline">View Transaction</button>
                   <button className="text-xs font-bold text-primary underline">Download QR</button>
                </div>
              </div>
            )}
          </div>

          {/* Stats/Recent */}
          <div className="space-y-6">
            <div className="glass-card p-6 rounded-3xl">
              <h3 className="font-bold text-gray-400 text-xs uppercase tracking-widest mb-4">Total Issued</h3>
              <div className="text-4xl font-bold">1,284</div>
            </div>
            <div className="glass-card p-6 rounded-3xl overflow-hidden">
              <h3 className="font-bold text-gray-400 text-xs uppercase tracking-widest mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold">Certificate #{i}04...</p>
                      <p className="text-[10px] text-gray-400">2 mins ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssuerDashboard;
