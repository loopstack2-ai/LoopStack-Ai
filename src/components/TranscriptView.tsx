import React from 'react';
import { Mic, Search, MoreVertical, Calendar, Clock, Users, Bookmark, Copy, Play, SkipBack, SkipForward, Edit3, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Meeting } from '../types';

interface TranscriptViewProps {
  meeting: Meeting;
  onShare: () => void;
}

export const TranscriptView: React.FC<TranscriptViewProps> = ({ meeting, onShare }) => {
  return (
    <div className="flex flex-col h-full overflow-y-auto bg-surface">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-surface/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Mic className="text-primary-container w-6 h-6" />
          <h1 className="font-headline font-black text-primary-container text-xl">Meeting Archive</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-on-surface-variant">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-on-surface-variant">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="pt-24 pb-48 px-6 max-w-4xl mx-auto w-full">
        {/* Editorial Header */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-gray-200 text-on-surface-variant text-[10px] font-sans font-bold uppercase tracking-widest rounded-full">
              Archive No. {meeting.archiveNo}
            </span>
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-sans font-bold uppercase tracking-widest rounded-full">
              Completed
            </span>
          </div>
          <h2 className="font-headline font-extrabold text-5xl md:text-6xl text-on-surface tracking-tight leading-tight mb-4">
            {meeting.title}
          </h2>
          <div className="flex flex-wrap items-center gap-6 text-on-surface-variant font-body text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{meeting.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{meeting.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{meeting.speakers} Speakers</span>
            </div>
          </div>
        </section>

        {/* Transcript Content */}
        <div className="space-y-10">
          {meeting.segments.map((segment) => (
            <article 
              key={segment.id}
              className={`group relative px-4 py-6 rounded-2xl transition-all ${
                segment.isActive 
                  ? 'bg-white ring-1 ring-gray-100 shadow-sm' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <header className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-headline font-bold text-xs ${
                    segment.speakerId === 'S1' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {segment.speakerId}
                  </div>
                  <span className={`font-headline font-bold tracking-wide text-sm ${
                    segment.speakerId === 'S1' ? 'text-primary' : 'text-secondary'
                  }`}>
                    Speaker {segment.speakerId.slice(1)}
                  </span>
                </div>
                {segment.isActive ? (
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="font-sans text-[11px] text-primary font-bold uppercase">Currently Playing • {segment.startTime}</span>
                  </div>
                ) : (
                  <span className="font-sans text-[11px] text-on-surface-variant/50 font-medium">{segment.startTime} - {segment.endTime}</span>
                )}
              </header>
              <p className={`font-body text-lg leading-[1.8] text-on-surface ${
                segment.isActive ? 'font-medium italic text-xl' : 'font-light'
              }`}>
                {segment.isActive ? `"${segment.text}"` : segment.text}
              </p>
              {segment.isActive && (
                <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-4">
                  <button className="text-primary text-xs font-sans font-bold flex items-center gap-1 hover:underline">
                    <Bookmark className="w-4 h-4" /> Add Note
                  </button>
                  <button className="text-on-surface-variant text-xs font-sans font-bold flex items-center gap-1 hover:underline">
                    <Copy className="w-4 h-4" /> Copy Segment
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </main>

      {/* Floating Audio Control */}
      <div className="fixed bottom-32 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-40">
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-4 shadow-xl flex items-center justify-between ring-1 ring-white/50">
          <div className="flex items-center gap-4 flex-1">
            <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center active:scale-95 transition-transform">
              <Play className="w-6 h-6 fill-current" />
            </button>
            <div className="flex-1 space-y-1">
              <div className="flex justify-between font-sans text-[10px] text-on-surface-variant font-bold">
                <span>02:46</span>
                <span>42:15</span>
              </div>
              <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[7%]"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 ml-6">
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <section className="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-8 pb-8 pt-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button className="flex-1 bg-gray-100 text-primary font-sans font-semibold text-[11px] uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 active:scale-95 transition-all">
            <Edit3 className="w-4 h-4" /> EDIT
          </button>
          <button 
            onClick={onShare}
            className="flex-[2] bg-primary text-white font-sans font-semibold text-[11px] uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            <Share2 className="w-4 h-4" /> SHARE
          </button>
        </div>
      </section>
    </div>
  );
};
