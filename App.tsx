
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import FireworkCanvas from './components/FireworkCanvas';
import FlowerGarden from './components/FlowerGarden';
import LoveNoteCard from './components/LoveNoteCard';
import { generateLoveNote } from './services/geminiService';
import { LoveNote } from './types';

const App: React.FC = () => {
  const [notes, setNotes] = useState<LoveNote[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [currentHour, setCurrentHour] = useState(new Date().getHours());

  useEffect(() => {
    const timer = setInterval(() => setCurrentHour(new Date().getHours()), 60000);
    return () => clearInterval(timer);
  }, []);

  const themeColors = useMemo(() => {
    if (currentHour >= 5 && currentHour < 12) {
      return { blob1: 'bg-rose-500/10', blob2: 'bg-amber-400/5', blob3: 'bg-pink-400/5' };
    } else if (currentHour >= 12 && currentHour < 17) {
      return { blob1: 'bg-pink-600/10', blob2: 'bg-indigo-400/5', blob3: 'bg-sky-400/5' };
    } else if (currentHour >= 17 && currentHour < 21) {
      return { blob1: 'bg-orange-600/10', blob2: 'bg-purple-700/10', blob3: 'bg-pink-600/10' };
    } else {
      return { blob1: 'bg-indigo-900/15', blob2: 'bg-fuchsia-900/10', blob3: 'bg-purple-900/15' };
    }
  }, [currentHour]);

  const fetchNewNote = useCallback(async () => {
    setIsLoading(true);
    const data = await generateLoveNote();
    const newNote: LoveNote = {
      id: Date.now().toString(),
      title: data.title,
      content: data.content,
      category: data.category,
      iconType: data.iconType,
      timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
    setNotes(prev => [newNote, ...prev]);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    setNotes([
      {
        id: '1',
        title: "Eternal Vows 💍✨",
        content: "Every 'I love you' whispered across the miles is a thread in the beautiful life we're weaving. Our souls have already met where the distance doesn't exist. 🥺💖💏",
        category: 'Promises',
        iconType: 'sparkles',
        timestamp: "Jan 1"
      },
      {
        id: '2',
        title: "Destiny's Dream 🌠☁️",
        content: "I dream of the dawn where the first thing I see isn't my phone screen, but your beautiful face. We're building our own heaven, brick by brick, pixel by pixel. 🏡💖✨",
        category: 'Dreams',
        iconType: 'cloud',
        timestamp: "Jan 1"
      },
      {
        id: '3',
        title: "The Midnight Bond 📞💤",
        content: "The sound of your breathing on the other side of the call is the only lullaby I'll ever need. Even when we're apart, you're the only home I know. 🎀✨🧸",
        category: 'Calls',
        iconType: 'video',
        timestamp: "Jan 1"
      },
      {
        id: '4',
        title: "Whispered Secrets 🧸🍭",
        content: "I carry our little jokes and whispered secrets like precious jewels. No matter how far the world tries to pull us, we always have our own secret language of love. 🥺🎀✨",
        category: 'Memories',
        iconType: 'teddy',
        timestamp: "Jan 1"
      }
    ]);
  }, []);

  if (!isRevealed) {
    return (
      <div className="mobile-frame flex flex-col items-center justify-center text-white overflow-hidden transition-colors duration-[3000ms]">
        <FlowerGarden />
        <div className={`absolute inset-0 ${themeColors.blob1} blur-[80px] rounded-full scale-150 pointer-events-none z-0 opacity-40 animate-pulse-slow`}></div>
        
        <div className="relative z-20 text-center flex flex-col items-center px-8 animate-in fade-in zoom-in duration-1000">
          <div className="relative mb-8 group active:scale-95 transition-transform duration-500">
            <div className="absolute -inset-4 bg-pink-500/20 blur-[30px] rounded-full group-hover:bg-pink-500/40 group-active:bg-pink-600/50 transition-all duration-700"></div>
            <div className="w-28 h-28 bg-gradient-to-br from-pink-500 via-purple-700 to-indigo-900 rounded-[2rem] flex items-center justify-center shadow-[0_0_40px_rgba(236,72,153,0.3)] animate-bounce-slow border border-white/20 transition-transform group-hover:scale-110 active-glow">
              <span className="text-5xl drop-shadow-2xl group-hover:animate-pulse">🧸</span>
            </div>
          </div>
          
          <h1 className="text-5xl font-romantic text-white mb-2 text-glow-pink-strong leading-none tracking-tight shimmer-text group-hover:scale-105 transition-transform">Infinite</h1>
          <p className="text-[10px] uppercase tracking-[0.6em] text-pink-300/60 mb-10 font-light italic">Yogesh & Sayuri • 2026</p>
          
          <button
            onClick={() => setIsRevealed(true)}
            className="group relative flex items-center space-x-4 px-8 py-4 bg-gradient-to-r from-[#ff1a5e] to-[#7c3aed] text-white rounded-full text-lg font-black transition-all hover:scale-110 active:scale-95 overflow-hidden hover-glow shadow-[0_15px_30px_rgba(255,26,94,0.4)]"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="group-hover:rotate-12 transition-transform">🧸</span>
            <span className="tracking-tighter uppercase">Enter Sanctuary</span>
            <span className="group-hover:-rotate-12 transition-transform">💏</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-frame pb-24 transition-colors duration-[3000ms] group/page">
      <FireworkCanvas />
      <FlowerGarden />
      
      <div className={`fixed inset-0 pointer-events-none z-0`}>
        <div className={`absolute top-[-5%] right-[-5%] w-[300px] h-[300px] ${themeColors.blob1} rounded-full blur-[80px] opacity-30 animate-pulse-slow`}></div>
        <div className={`absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] ${themeColors.blob2} rounded-full blur-[80px] opacity-30 animate-pulse-slow`} style={{ animationDelay: '2s' }}></div>
      </div>
      
      <header className="relative z-40 pt-10 pb-4 text-center px-5">
        <div className="relative inline-block animate-bounce-slow hover:scale-105 transition-transform duration-700">
           {/* Enhanced Ambient Glow */}
           <div className="absolute inset-0 bg-gradient-to-r from-rose-500/30 via-amber-400/20 to-purple-500/30 blur-[40px] rounded-full scale-125 opacity-70"></div>
           
           <div className="relative py-6 px-12 bg-white/5 backdrop-blur-[50px] rounded-[3rem] border border-white/20 mb-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-700 hover:bg-white/10 group/title">
              <h2 className="flex flex-col items-center gap-1 group-hover/title:scale-105 transition-transform duration-500">
                 <span className="text-4xl md:text-5xl font-romantic font-black text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.6)] leading-none shimmer-text mb-2">
                   Happy New Year
                 </span>
                 <div className="flex flex-col items-center">
                   <div className="flex items-center gap-2 mb-1">
                     <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-pink-500/50"></span>
                     <span className="text-pink-100/40 italic font-serif text-[10px] tracking-[0.4em] uppercase">My Beloved</span>
                     <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-pink-500/50"></span>
                   </div>
                   <div className="relative flex flex-col items-center">
                     {/* Floating Crown above Sayuri */}
                     <span className="text-2xl absolute -top-8 animate-bounce opacity-80 drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]">👑</span>
                     <span className="text-3xl md:text-4xl font-romantic font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-500 to-purple-400 drop-shadow-[0_0_12px_rgba(236,72,153,0.5)] tracking-wide">
                        Princesss Sayuri
                     </span>
                   </div>
                 </div>
              </h2>
           </div>
        </div>
        
        <div className="mb-8 hover:scale-102 transition-transform duration-500">
          <h1 className="text-7xl font-romantic text-white mb-1 text-glow-pink-strong leading-none shimmer-text select-none">Our Love</h1>
          <p className="text-[10px] font-serif text-pink-100/40 italic tracking-[0.5em] font-light uppercase opacity-60">Infinite • Eternal • Endless</p>
        </div>
      </header>

      <main className="relative z-30 px-5 space-y-10">
        <div className="flex flex-col space-y-8">
          {notes.map((note, index) => (
            <div key={note.id} className="animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both" style={{ animationDelay: `${index * 0.1}s` }}>
              <LoveNoteCard note={note} />
            </div>
          ))}
        </div>

        <div className="pt-8 text-center">
          <div className="bg-gradient-to-b from-white/10 via-white/5 to-transparent backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col items-center shadow-2xl relative group/action overflow-hidden transition-all hover:bg-white/15 hover-glow">
             <div className="w-16 h-16 rounded-[1.2rem] bg-white/5 flex items-center justify-center text-pink-300 mb-6 border border-white/10 group-hover/action:scale-110 group-hover/action:rotate-12 transition-all duration-700">
               <span className="text-4xl drop-shadow-2xl">🎀</span>
             </div>
             
             <p className="text-pink-50 italic text-xl mb-8 text-center leading-relaxed font-light px-2 drop-shadow-md group-hover:text-white transition-colors">
               "Every heart beat is a promise for 2026."
             </p>
             
             <button
              onClick={fetchNewNote}
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-[#ff1a5e] via-[#7c3aed] to-[#ff1a5e] bg-[length:200%_auto] hover:bg-[100%_0] text-white rounded-full font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-[0_15px_30px_rgba(255,26,94,0.4)] disabled:opacity-50 hover-glow"
             >
               {isLoading ? (
                 <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
               ) : (
                 <div className="flex items-center gap-3 group-hover:animate-pulse">
                   <span>✨</span>
                   <span className="tracking-tighter uppercase">Whisper Love</span>
                   <span>🤙</span>
                 </div>
               )}
             </button>
          </div>
        </div>

        <div className="mt-12 relative group/letter">
          {!letterOpened ? (
            <div className="text-center py-16 animate-in fade-in zoom-in duration-1000">
              <div className="relative inline-block mb-8 group-hover:scale-110 transition-transform duration-700">
                <div className="absolute -inset-8 bg-rose-500/10 blur-[30px] rounded-full animate-pulse-slow"></div>
                <div className="text-7xl animate-bounce-slow drop-shadow-[0_0_20px_rgba(244,114,182,0.6)]">💌</div>
              </div>
              <h4 className="text-2xl font-romantic text-pink-100 mb-8 drop-shadow-2xl opacity-90 group-hover:scale-105 transition-transform">Our Sacred Vow</h4>
              <button 
                onClick={() => setLetterOpened(true)}
                className="px-8 py-3 rounded-full glass-card text-white font-black text-xs uppercase tracking-[0.4em] hover:bg-white/20 hover:scale-110 transition-all shadow-xl border border-pink-500/20 active-glow"
              >
                Reveal Love Letter💌
              </button>
            </div>
          ) : (
            <div className="p-6 bg-gradient-to-br from-[#1e1136] via-[#2d0f3a] to-[#07010e] backdrop-blur-[80px] rounded-[2.5rem] border border-white/20 relative overflow-hidden animate-in slide-in-from-bottom-8 fade-in duration-1000 shadow-3xl hover-glow mx-auto transition-all hover:scale-[1.02] active-glow">
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-3xl font-romantic text-white flex items-baseline gap-2 shimmer-text leading-none group-hover:translate-x-1 transition-transform">
                    <span className="text-5xl text-white">M</span>y DEAR WIFEE💝,
                  </h2>
                </div>
                
                <div className="space-y-4 text-white/90 leading-relaxed text-base font-light italic text-justify group-hover:text-white transition-colors">
                  <p className="animate-in fade-in slide-in-from-left duration-1000 delay-100">
                    Distance is just a canvas for us to paint our love upon. Every mile is a testament to how far our hearts travel for each other. 🥺💖
                  </p>
                  <p className="animate-in fade-in slide-in-from-left duration-1000 delay-300">
                    I carry your voice in my silence. 2026 is the year we finally become one. We are building our sanctuary. 💏✨
                  </p>
                  <p className="animate-in fade-in slide-in-from-left duration-1000 delay-500">
                    You are my sanctuary and my greatest truth. I promise to cherish you with every breath, now and forever. 🌌💍🧸
                  </p>
                </div>
                
                <div className="mt-10 flex flex-col items-end">
                   <div className="h-[1px] w-24 bg-white/20 mb-4 opacity-30 group-hover:w-32 transition-all"></div>
                   <span className="font-romantic text-2xl text-pink-100 mb-4 leading-none group-hover:scale-110 transition-transform origin-right">Waiting For You.</span>
                   
                   <div className="relative bg-white/5 backdrop-blur-xl px-5 py-2 rounded-full border border-white/10 shadow-xl transition-all hover:bg-white/10 hover:scale-105 active-glow">
                     <span className="relative text-white font-black tracking-widest uppercase text-[10px]">Forever Yours - YOGESH💖</span>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
