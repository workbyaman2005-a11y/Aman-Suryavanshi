
import React, { useState } from 'react';
import { generateSkillImage } from '../services/geminiService.ts';
import { Language } from '../types.ts';

// Fix: Add lang to props to satisfy App.tsx type requirements
const PhotoEditing: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const result = await generateSkillImage(prompt, 'photo');
      setImage(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold text-amber-400">Photo Editing Masterclass 📸</h2>
          <p className="text-amber-100/70">
            Learn color correction, composition, and high-end retouching. 
            Use our AI Assistant to generate editing inspiration or reference images.
          </p>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-amber-500 uppercase tracking-wider">Describe the style you want to learn</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A moody cinematic portrait with orange and teal color grading..."
              className="w-full h-32 bg-amber-950/40 border border-amber-500/30 rounded-xl p-4 text-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-4 bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 text-white font-bold rounded-xl shadow-lg shadow-amber-900/40 transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'Visualizing Ideas...' : 'Generate Reference Image 💡'}
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-[300px] diwali-card rounded-2xl flex items-center justify-center border-amber-500/20 overflow-hidden relative">
          {image ? (
            <img src={image} alt="Generated" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center p-8 space-y-2 opacity-50">
              <div className="text-6xl">🎨</div>
              <p>Your AI generated reference will appear here.</p>
            </div>
          )}
          {loading && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      </div>

      <section className="grid md:grid-cols-3 gap-6">
        {['Basics', 'Retouching', 'Compositing'].map((skill, idx) => (
          <div key={idx} className="p-6 bg-amber-900/30 border border-amber-500/20 rounded-xl">
            <h3 className="text-xl font-bold text-amber-400 mb-2">{skill}</h3>
            <ul className="text-sm text-amber-100/60 space-y-1">
              <li>• Key shortcuts</li>
              <li>• Layer management</li>
              <li>• Pro workflows</li>
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
};

export default PhotoEditing;
