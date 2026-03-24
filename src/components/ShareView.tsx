import React from 'react';
import { Mic, X, Mail, MessageSquare, Download, Link, List, Settings } from 'lucide-react';
import { motion } from 'motion/react';

interface ShareViewProps {
  onClose: () => void;
}

export const ShareView: React.FC<ShareViewProps> = ({ onClose }) => {
  return (
    <div className="flex flex-col h-full bg-surface overflow-y-auto">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-gray-100/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Mic className="text-primary-container w-6 h-6" />
          <h1 className="font-headline font-black text-primary-container text-xl tracking-tight">Meeting Archive</h1>
        </div>
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
        >
          <X className="w-5 h-5 text-on-surface-variant" />
        </button>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto w-full flex flex-col gap-8">
        {/* File Metadata Preview */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-gray-100 p-6 rounded-2xl flex flex-col justify-between aspect-video relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-5">
              <Mic className="w-32 h-32" />
            </div>
            <div>
              <span className="font-sans text-[11px] uppercase tracking-widest text-on-surface-variant opacity-60">Duration</span>
              <p className="font-headline font-bold text-3xl text-primary mt-1">42:18</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 bg-gray-300 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-2/3"></div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 p-6 rounded-2xl flex flex-col justify-between aspect-video relative overflow-hidden">
            <div className="absolute -right-4 -top-4 opacity-5">
              <Download className="w-32 h-32" />
            </div>
            <div>
              <span className="font-sans text-[11px] uppercase tracking-widest text-on-surface-variant opacity-60">File Size</span>
              <p className="font-headline font-bold text-3xl text-primary mt-1">12.4 MB</p>
            </div>
            <p className="font-sans text-xs text-on-surface-variant">Combined .mp3 & .pdf</p>
          </div>
        </section>

        {/* Share Options Header */}
        <div className="text-center mt-4">
          <h2 className="font-headline font-bold text-2xl tracking-tight">Share Recording</h2>
          <p className="text-on-surface-variant font-body mt-2">Executive Summary & Audio Archive</p>
        </div>

        {/* Major Share Actions */}
        <div className="flex flex-col gap-4">
          <button className="group flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-active:scale-95 transition-transform">
                <Mail className="text-primary w-8 h-8" />
              </div>
              <div className="text-left">
                <p className="font-headline font-bold text-lg text-on-surface">Send via Email</p>
                <p className="font-sans text-sm text-on-surface-variant">Includes full transcript attachment</p>
              </div>
            </div>
            <X className="w-5 h-5 text-gray-300 rotate-45" />
          </button>

          <button className="group flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center group-active:scale-95 transition-transform">
                <MessageSquare className="text-green-600 w-8 h-8" />
              </div>
              <div className="text-left">
                <p className="font-headline font-bold text-lg text-on-surface">Send via WhatsApp</p>
                <p className="font-sans text-sm text-on-surface-variant">Quick audio snippet & summary</p>
              </div>
            </div>
            <X className="w-5 h-5 text-gray-300 rotate-45" />
          </button>
        </div>

        {/* Secondary Options */}
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 py-4 bg-gray-100 rounded-xl font-sans font-semibold text-primary transition-opacity hover:opacity-80">
            <Download className="w-4 h-4" /> Save to device
          </button>
          <button className="flex items-center justify-center gap-2 py-4 bg-gray-100 rounded-xl font-sans font-semibold text-primary transition-opacity hover:opacity-80">
            <Link className="w-4 h-4" /> Copy link
          </button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-8 pb-8 pt-4 bg-white/70 backdrop-blur-xl border-t border-gray-100 rounded-t-3xl">
        <a className="flex flex-col items-center justify-center bg-primary-container text-white rounded-full px-6 py-2 transition-all duration-300 ease-out active:scale-90" href="#">
          <List className="w-5 h-5" />
          <span className="font-sans font-semibold text-[11px] uppercase tracking-widest mt-0.5">Records</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant/40 hover:text-primary-container transition-all duration-300 ease-out active:scale-90" href="#">
          <Settings className="w-5 h-5" />
          <span className="font-sans font-semibold text-[11px] uppercase tracking-widest mt-0.5">Settings</span>
        </a>
      </nav>
    </div>
  );
};
