
import React, { useState } from 'react';
import { generateStory } from '../services/geminiService.ts';
import { Language } from '../types.ts';
import { translations } from '../translations.ts';

const Storytelling: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const [topic, setTopic] = useState('');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);
  const t = translations[lang];

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const result = await generateStory(topic, lang);
      setStory(result || '');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-amber-400">{t.storyTitle}</h2>
        <p className="text-amber-100/60 italic">{t.storyTag}</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={t.placeholderTopic}
            className="flex-1 bg-amber-950/40 border border-amber-500/30 rounded-xl px-4 py-3 text-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-6 py-3 bg-amber-600 hover:bg-amber-500 rounded-xl font-bold whitespace-nowrap"
          >
            {loading ? t.loading : t.generate}
          </button>
        </div>

        {story && (
          <div className="diwali-card p-8 rounded-2xl border-amber-500/30 whitespace-pre-wrap leading-relaxed text-amber-50/90 font-serif text-lg shadow-2xl">
            {story}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <div className="p-4 bg-amber-900/20 border border-amber-500/20 rounded-xl">
            <h4 className="font-bold text-amber-400 mb-2">{lang === 'hi' ? 'कथानक संरचना' : 'Narrative Arc'}</h4>
            <p className="text-sm text-amber-100/60">{lang === 'hi' ? 'प्रारंभ, संघर्ष, चरमोत्कर्ष और समाधान के बारे में जानें।' : 'Learn about Exposition, Rising Action, Climax, and Resolution.'}</p>
          </div>
          <div className="p-4 bg-amber-900/20 border border-amber-500/20 rounded-xl">
            <h4 className="font-bold text-amber-400 mb-2">{lang === 'hi' ? 'चरित्र की गहराई' : 'Character Depth'}</h4>
            <p className="text-sm text-amber-100/60">{lang === 'hi' ? 'आंतरिक और बाहरी संघर्षों को समझें।' : 'Understand internal vs external conflicts.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Storytelling;
