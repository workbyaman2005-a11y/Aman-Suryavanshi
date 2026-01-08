
import React, { useState } from 'react';
import { generateSkillImage } from '../services/geminiService.ts';
import { Language } from '../types.ts';

// Fix: Add lang to props to satisfy App.tsx type requirements
const ThumbnailDesign: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const [title, setTitle] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateThumb = async () => {
    if (!title) return;
    setLoading(true);
    try {
      const res = await generateSkillImage(`Professional high-CTR YouTube thumbnail for a video titled: ${title}. Bold text, expressive human faces, contrasting colors.`, 'thumbnail');
      setImage(res);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-8">
      <div className="diwali-card p-10 rounded-[2.5rem] border-amber-500/30">
        <h2 className="text-3xl font-black text-amber-400 mb-4 italic">High-CTR Thumbnail Studio 🖼️</h2>
        <p className="text-amber-100/70 mb-8 max-w-xl">
          Learn how to stop the scroll. Use psychology-driven designs to get more views on your content.
        </p>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-amber-600 uppercase">Video Title for Context</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., How I made ₹1 Lakh in 30 days..."
                className="w-full bg-amber-950/40 border border-amber-500/30 rounded-xl px-4 py-4 text-amber-50"
              />
            </div>
            <button 
              onClick={generateThumb}
              className="w-full py-4 bg-green-600 hover:bg-green-500 rounded-xl font-black text-lg transition-all"
            >
              {loading ? 'Creating Mockup...' : 'Generate Design Concept'}
            </button>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-black/20 rounded-xl text-center">
                <span className="block text-amber-400 font-bold">Rule of Thirds</span>
                <span className="text-[10px] text-amber-100/40">Keep main elements off-center</span>
              </div>
              <div className="p-4 bg-black/20 rounded-xl text-center">
                <span className="block text-amber-400 font-bold">Z-Pattern</span>
                <span className="text-[10px] text-amber-100/40">Eye flow optimization</span>
              </div>
            </div>
          </div>

          <div className="flex-1 aspect-video bg-amber-950/20 rounded-2xl border-4 border-amber-500/10 flex items-center justify-center overflow-hidden relative">
            {image ? (
              <img src={image} alt="Thumbnail mock" className="w-full h-full object-cover" />
            ) : (
              <div className="p-10 text-center opacity-30">
                <div className="text-8xl mb-4">📸</div>
                <p className="text-sm">Design visual concept will appear here</p>
              </div>
            )}
            {loading && <div className="absolute inset-0 bg-black/60 flex items-center justify-center"><div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThumbnailDesign;
