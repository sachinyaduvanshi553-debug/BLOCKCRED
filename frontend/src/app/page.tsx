"use client";
import { useEffect, useRef } from 'react';
import Navbar from '@/components/ui/Navbar';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck, Users, Zap, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
      });
      
      gsap.to(".floating-shape", {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-white overflow-hidden" ref={heroRef}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 hero-gradient">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="hero-content">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-blue-100">
              <Zap className="w-4 h-4" />
              <span>Next-Gen Credential Verification</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-6">
              Verify Everything <br />
              <span className="text-primary italic">Instantly.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg">
              The world's first decentralized credential system using 
              Blockchain, IPFS, and AI to stop fraud forever.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/verifier" className="btn-primary flex items-center justify-center">
                Get Started
              </Link>
              <button className="px-8 py-3 rounded-full font-semibold border border-gray-200 hover:bg-gray-50 transition-colors">
                Watch Demo
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="glass-card p-8 rounded-2xl relative z-10 floating-shape">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <ShieldCheck className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold">Encrypted Certificate</h3>
                  <p className="text-xs text-gray-500">Stored on Amoy Polygon</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-100 rounded w-3/4" />
                <div className="h-4 bg-gray-100 rounded w-1/2" />
                <div className="h-4 bg-gray-100 rounded w-5/6" />
              </div>
              <div className="mt-8 flex justify-between items-center bg-green-50 p-3 rounded-lg border border-green-100">
                <span className="text-green-600 text-sm font-bold flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1" /> VALIDATED BY AI
                </span>
                <span className="text-green-700 text-xs font-mono">HASH: 0x4f...a2</span>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400 font-semibold mb-12 uppercase tracking-widest text-sm">Trusted by Industry Leaders</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale contrast-125">
            <div className="text-2xl font-bold">ETH GLOBAL</div>
            <div className="text-2xl font-bold">POLYGON</div>
            <div className="text-2xl font-bold">PINATA</div>
            <div className="text-2xl font-bold">OPENAI</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="glass-card p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
            <ShieldCheck className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-2xl font-bold mb-4">Immutable Proof</h3>
            <p className="text-gray-600 leading-relaxed">
              Every certificate exists on the blockchain forever. Tamper-proof and eternally verifiable.
            </p>
          </div>
          <div className="glass-card p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
            <FileCheck className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-2xl font-bold mb-4">AI Fraud Shield</h3>
            <p className="text-gray-600 leading-relaxed">
              Proprietary AI detects font anomalies, layout shifts, and trust scores in milliseconds.
            </p>
          </div>
          <div className="glass-card p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
            <Users className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-2xl font-bold mb-4">Decentralized Trust</h3>
            <p className="text-gray-600 leading-relaxed">
              No central authority. Trust is distributed across global nodes and cryptographic hashes.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
