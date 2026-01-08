
import React, { useState } from 'react';
import { generateSkillImage } from '../services/geminiService.ts';
import { Language } from '../types.ts';

// Fix: Add lang to props to satisfy App.tsx type requirements
const WeddingDesign: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const [style, setStyle] = useState('Traditional');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateWeddingConcept = async () => {
    setLoading(true);
    try {
      const res = await generateSkillImage(`Elegant ${style} style Indian wedding invitation design with marigold flowers and mandap background`, 'wedding');
      setImage(res);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-1000">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-amber-400 mb-2">Wedding Photo & Card Design 💍</h2>
        <p className="text-amber-100/60">Specialized module for the big Indian wedding industry.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center bg-amber-900/10 p-8 rounded-3xl border border-amber-500/20">
        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-amber-400">Design Concept Generator</h3>
            <div className="flex flex-wrap gap-2">
              {['Traditional', 'Modern Minimalist', 'Royal Rajasthani', 'South Indian Decor'].map(s => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-4 py-2 rounded-full border text-xs font-bold transition-all ${style === s ? 'bg-amber-600 border-amber-400' : 'bg-transparent border-amber-500/30 text-amber-100/60'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <button 
            onClick={generateWeddingConcept}
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-pink-600 to-amber-600 rounded-xl font-bold shadow-lg shadow-pink-900/40"
          >
            {loading ? 'Designing your dream...' : 'Generate AI Concept 🎨'}
          </button>

          <div className="p-4 bg-amber-950/40 rounded-xl border border-amber-500/10">
            <h4 className="text-sm font-bold text-amber-400 mb-2">Pro Tip by Mihir</h4>
            <p className="text-xs text-amber-100/60 leading-relaxed italic">
              "When designing wedding cards, use complementary colors like Maroon & Gold or Teal & Peach to create a premium feel that resonates with Indian traditions."
            </p>
          </div>
        </div>

        <div className="aspect-[4/5] diwali-card rounded-2xl overflow-hidden relative border border-amber-500/20 shadow-2xl">
          {image ? (
            <img src={image} alt="Wedding concept" className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-12 text-center opacity-30">
              <div>
                <div className="text-7xl mb-4">🪔</div>
                <p>Select a style and generate your first luxury wedding concept.</p>
              </div>
            </div>
          )}
          {loading && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 border-t-4 border-amber-400 rounded-full animate-spin"></div>
              <p className="text-amber-400 font-bold animate-pulse">Creating Magic...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeddingDesign;
