
import React, { useState, useRef } from 'react';
import { LoveNote } from '../types';

interface LoveNoteCardProps {
  note: LoveNote;
}

const IconMapper = ({ type }: { type: string }) => {
  const baseClasses = "w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-500/30 via-white/5 to-transparent text-pink-300 mb-5 border border-white/10 shadow-[0_0_20px_rgba(244,114,182,0.15)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 relative overflow-hidden active-glow";
  
  const icons: Record<string, React.ReactNode> = {
    location: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
    compass: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>,
    message: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>,
    star: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>,
    video: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>,
    music: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/></svg>,
    moon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>,
    gift: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/><circle cx="12" cy="12" r="2" /></svg>,
    heart: <svg className="w-7 h-7" fill="currentColor" stroke="none" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>,
    camera: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
    cloud: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>,
    plane: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>,
    sparkles: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>,
    sun: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>,
    teddy: <span className="text-2xl animate-pulse">🧸</span>
  };

  return (
    <div className={baseClasses}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      {icons[type] || icons.heart}
    </div>
  );
};

const LoveNoteCard: React.FC<LoveNoteCardProps> = ({ note }) => {
  const [liked, setLiked] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - card.left;
    const mouseY = e.clientY - card.top;
    
    // Smooth 3D tilt
    const centerX = card.width / 2;
    const centerY = card.height / 2;
    const rotateX = -((mouseY - centerY) / centerY) * 12;
    const rotateY = ((mouseX - centerX) / centerX) * 12;
    
    setRotate({ x: rotateX, y: rotateY });
    setGlare({ 
      x: (mouseX / card.width) * 100, 
      y: (mouseY / card.height) * 100 
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50 });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className="relative p-[1.5px] rounded-[2.2rem] group transition-all duration-300"
    >
      {/* Interactive Background distortion logic handled by CSS group:hover */}
      <div className="absolute -inset-4 bg-distortion bg-gradient-to-tr from-pink-500/10 via-purple-500/10 to-transparent opacity-0 blur-2xl z-0"></div>
      
      <div 
        className="glass-card p-5 rounded-[2.1rem] relative overflow-hidden h-full flex flex-col z-10 transition-transform duration-500 ease-out border-white/10 group-hover:border-pink-500/40 active-glow"
        style={{ 
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          boxShadow: Math.abs(rotate.x) > 0.1 ? `0 ${20 + Math.abs(rotate.x) * 2}px 60px -20px rgba(0,0,0,0.6)` : 'none'
        }}
      >
        {/* Dynamic Light/Glare Trail */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-500"
          style={{ 
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.4) 0%, transparent 70%)`
          }}
        ></div>
        
        <IconMapper type={note.iconType || 'heart'} />
        
        <h3 className="text-xl font-romantic text-white mb-2 group-hover:translate-x-1 transition-transform duration-500 drop-shadow-md">
          {note.title}
        </h3>
        
        <p className="text-pink-50/80 leading-relaxed font-light text-base mb-6 italic whitespace-pre-wrap tracking-wide group-hover:text-white transition-colors duration-500">
          "{note.content}"
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
          <div className="flex items-center space-x-3">
            <div className="relative h-10 w-20 flex items-center justify-center group/emblem">
               {/* Animated Gradient Background for YS */}
               <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-purple-500/20 rounded-full blur-[8px] opacity-0 group-hover/emblem:opacity-100 group-hover/emblem:animate-pulse transition-opacity duration-500"></div>
               
               <div className="relative z-20 flex -space-x-2 transition-transform duration-700 group-hover/emblem:scale-110 group-hover/emblem:rotate-3">
                 <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 via-pink-500 to-rose-700 border border-white/40 flex items-center justify-center text-white font-black text-[10px] shadow-lg relative overflow-hidden active-glow">
                    <div className="absolute inset-0 bg-white/10 group-hover/emblem:animate-shimmer"></div>
                    Y
                 </div>
                 <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-700 via-purple-600 to-indigo-800 border border-white/40 flex items-center justify-center text-white font-black text-[10px] shadow-lg relative overflow-hidden active-glow">
                    <div className="absolute inset-0 bg-white/10 group-hover/emblem:animate-shimmer"></div>
                    S
                 </div>
               </div>
            </div>
            <span className="text-[10px] text-pink-300/60 font-black uppercase tracking-[0.2em] group-hover:tracking-[0.3em] transition-all duration-700">{note.timestamp}</span>
          </div>
          
          <button 
            onClick={() => setLiked(!liked)}
            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-500 hover:scale-125 active:scale-90 active-glow ${liked ? 'bg-pink-600 text-white shadow-[0_8px_25px_rgba(244,114,182,0.6)]' : 'bg-white/5 text-white/30 hover:bg-white/10'}`}
          >
            <svg className={`w-4 h-4 transition-transform duration-500 ${liked ? 'scale-125 rotate-[360deg]' : ''}`} fill={liked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoveNoteCard;
