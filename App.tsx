
import React, { useState, useEffect } from 'react';
import { AppTab, Language } from './types.ts';
import { translations } from './translations.ts';
import { DiyaIcon } from './components/DiyaIcon.tsx';
import Home from './pages/Home.tsx';
import PhotoEditing from './pages/PhotoEditing.tsx';
import VideoEditing from './pages/VideoEditing.tsx';
import Storytelling from './pages/Storytelling.tsx';
import DigitalProducts from './pages/DigitalProducts.tsx';
import AIPrompting from './pages/AIPrompting.tsx';
import AIProductivity from './pages/AIProductivity.tsx';
import WeddingDesign from './pages/WeddingDesign.tsx';
import ThumbnailDesign from './pages/ThumbnailDesign.tsx';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [lang, setLang] = useState<Language>('hi');

  const t = translations[lang];

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME: return <Home onNavigate={setActiveTab} lang={lang} />;
      case AppTab.PHOTO_EDITING: return <PhotoEditing onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      case AppTab.VIDEO_EDITING: return <VideoEditing onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      case AppTab.STORYTELLING: return <Storytelling onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      case AppTab.DIGITAL_PRODUCTS: return <DigitalProducts onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      case AppTab.AI_PROMPTING: return <AIPrompting onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      case AppTab.AI_PRODUCTIVITY: return <AIProductivity onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      case AppTab.WEDDING_DESIGN: return <WeddingDesign onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      case AppTab.THUMBNAIL_DESIGN: return <ThumbnailDesign onBack={() => setActiveTab(AppTab.HOME)} lang={lang} />;
      default: return <Home onNavigate={setActiveTab} lang={lang} />;
    }
  };

  return (
    <div className="flex flex-col h-full diwali-gradient text-amber-50 select-none">
      {/* App Header - Sticky */}
      <header className="shrink-0 p-4 pt-6 diwali-card border-b border-amber-500/20 flex justify-between items-center z-50">
        <div className="flex items-center gap-2" onClick={() => setActiveTab(AppTab.HOME)}>
          <DiyaIcon className="w-8 h-8" />
          <div>
            <h1 className="text-xl font-black diwali-glow tracking-tighter text-amber-400">SkillMitra</h1>
            <p className="text-[7px] uppercase tracking-[0.2em] text-amber-600 font-bold -mt-1">{t.by}</p>
          </div>
        </div>
        
        <div className="flex bg-amber-950/80 rounded-full p-0.5 border border-amber-500/10">
          <button 
            onClick={() => setLang('en')}
            className={`px-3 py-1 rounded-full text-[9px] font-black transition-all ${lang === 'en' ? 'bg-amber-500 text-amber-950' : 'text-amber-500/40'}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLang('hi')}
            className={`px-3 py-1 rounded-full text-[9px] font-black transition-all ${lang === 'hi' ? 'bg-amber-500 text-amber-950' : 'text-amber-500/40'}`}
          >
            हिंदी
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 pb-28 custom-scroll">
        {renderContent()}
      </main>

      {/* Mobile App Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-[450px] mx-auto diwali-card border-t border-amber-500/30 flex justify-around items-center p-3 pb-6 z-50 rounded-t-3xl">
        <button 
          onClick={() => setActiveTab(AppTab.HOME)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === AppTab.HOME ? 'bottom-nav-active' : 'text-amber-500/40'}`}
        >
          <span className="text-2xl">🏠</span>
          <span className="text-[9px] font-bold uppercase tracking-widest">{lang === 'hi' ? 'होम' : 'Home'}</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.AI_PROMPTING)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === AppTab.AI_PROMPTING ? 'bottom-nav-active' : 'text-amber-500/40'}`}
        >
          <span className="text-2xl">🤖</span>
          <span className="text-[9px] font-bold uppercase tracking-widest">AI Tools</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.DIGITAL_PRODUCTS)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === AppTab.DIGITAL_PRODUCTS ? 'bottom-nav-active' : 'text-amber-500/40'}`}
        >
          <span className="text-2xl">🛍️</span>
          <span className="text-[9px] font-bold uppercase tracking-widest">{lang === 'hi' ? 'दुकान' : 'Shop'}</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.WEDDING_DESIGN)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === AppTab.WEDDING_DESIGN ? 'bottom-nav-active' : 'text-amber-500/40'}`}
        >
          <span className="text-2xl">💍</span>
          <span className="text-[9px] font-bold uppercase tracking-widest">{lang === 'hi' ? 'शादी' : 'Wedding'}</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
