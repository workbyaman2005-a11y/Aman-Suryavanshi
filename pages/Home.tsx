
import React from 'react';
import { AppTab, Language } from '../types.ts';
import { translations } from '../translations.ts';

interface HomeProps {
  onNavigate: (tab: AppTab) => void;
  lang: Language;
}

const Home: React.FC<HomeProps> = ({ onNavigate, lang }) => {
  const t = translations[lang];
  
  const modules = [
    { id: AppTab.PHOTO_EDITING, title: t.photoEditing, icon: '📸', color: 'from-blue-600', sub: lang === 'hi' ? 'प्रो फोटो एडिटिंग' : 'Pro Editing' },
    { id: AppTab.VIDEO_EDITING, title: t.videoEditing, icon: '🎬', color: 'from-red-600', sub: lang === 'hi' ? 'वीडियो मेकिंग' : 'Video Making' },
    { id: AppTab.THUMBNAIL_DESIGN, title: t.thumbnailDesign, icon: '🖼️', color: 'from-green-600', sub: lang === 'hi' ? 'YouTube ग्रोथ' : 'YouTube Growth' },
    { id: AppTab.STORYTELLING, title: t.storytelling, icon: '📖', color: 'from-purple-600', sub: lang === 'hi' ? 'कहानी लेखन' : 'Creative Writing' },
    { id: AppTab.AI_PRODUCTIVITY, title: t.aiProductivity, icon: '⚡', color: 'from-indigo-600', sub: lang === 'hi' ? 'फास्ट वर्क' : 'Fast Workflow' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Hero Banner */}
      <section className="relative overflow-hidden p-6 rounded-[2rem] diwali-card border-amber-500/30 text-center">
        <div className="absolute top-0 right-0 p-2 opacity-20">🪔</div>
        <h2 className="text-2xl font-black text-amber-400 mb-1 leading-none">{t.welcome} SkillMitra</h2>
        <p className="text-[10px] text-amber-100/60 uppercase tracking-widest mb-4">Glow with Skills by Mihir Suryavanshi</p>
        
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-3 rounded-xl shadow-lg shadow-orange-900/20">
          <p className="text-xs font-bold text-white">{t.diwaliSpecial}</p>
          <p className="text-[9px] text-white/80">{t.offerDesc}</p>
        </div>
      </section>

      {/* Grid Menu */}
      <div className="grid grid-cols-2 gap-3">
        {modules.map((mod) => (
          <button
            key={mod.id}
            onClick={() => onNavigate(mod.id)}
            className="group relative p-4 diwali-card rounded-2xl border-amber-500/10 active:scale-95 transition-all text-left overflow-hidden h-28"
          >
             <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${mod.color} to-transparent opacity-10 rounded-bl-full`}></div>
             <div className="text-3xl mb-2">{mod.icon}</div>
             <h3 className="text-xs font-bold text-amber-100 leading-tight">{mod.title}</h3>
             <p className="text-[8px] text-amber-500/60 font-bold uppercase">{mod.sub}</p>
          </button>
        ))}
      </div>

      {/* Owner Spotlight */}
      <div className="p-4 diwali-card rounded-2xl border-amber-500/10 flex items-center gap-4 bg-black/20">
        <div className="w-12 h-12 bg-amber-600/20 rounded-full flex items-center justify-center text-xl border border-amber-500/30">
          👤
        </div>
        <div>
          <p className="text-[10px] text-amber-500 uppercase font-black">Founder & Mentor</p>
          <p className="text-sm font-bold text-amber-100">Mihir Suryavanshi</p>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="py-8 text-center opacity-20 flex flex-col items-center gap-1">
        <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
        <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
        <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
        <p className="text-[8px] tracking-[0.5em] font-bold text-amber-500 uppercase mt-2">SkillMitra Mobile App</p>
      </div>
    </div>
  );
};

export default Home;
