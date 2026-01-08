
import React, { useState } from 'react';
import { generatePrompt } from '../services/geminiService.ts';
import { Language } from '../types.ts';
import { translations } from '../translations.ts';

const AIPrompting: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const [skill, setSkill] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const t = translations[lang];

  const handleGenerate = async () => {
    if (!skill) return;
    setLoading(true);
    try {
      const text = await generatePrompt(skill, lang);
      setResult(text || '');
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="diwali-card p-8 rounded-3xl border-amber-500/30 space-y-6">
        <h2 className="text-3xl font-bold text-amber-400">{t.promptTitle}</h2>
        <p className="text-amber-100/70">
          {lang === 'hi' ? 
            'प्रॉम्प्ट मानव विचार और मशीन इंटेलिजेंस के बीच का पुल है। फॉर्मूला सीखें: [भूमिका] + [संदर्भ] + [कार्य] + [बाधा]। ' : 
            'The prompt is the bridge between human thought and machine intelligence. Master the formula: [Role] + [Context] + [Task] + [Constraint].'
          }
        </p>

        <div className="space-y-4">
          <label className="text-sm font-bold text-amber-500 uppercase">{lang === 'hi' ? 'आपको किस क्षेत्र के लिए प्रॉम्प्ट चाहिए?' : 'WHICH FIELD DO YOU NEED PROMPTS FOR?'}</label>
          <div className="flex gap-3">
            <input 
              type="text" 
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              className="flex-1 bg-amber-950/60 border border-amber-500/30 rounded-xl px-4 py-3"
              placeholder={lang === 'hi' ? 'जैसे: कोडिंग, कॉपीराइटिंग...' : 'e.g., Coding, Copywriting...'}
            />
            <button 
              onClick={handleGenerate}
              className="bg-amber-600 px-6 py-3 rounded-xl font-bold hover:bg-amber-500 transition-colors"
            >
              {loading ? t.loading : t.generate}
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-8 p-6 bg-black/40 rounded-2xl border border-amber-500/10 font-mono text-sm overflow-auto max-h-[500px] whitespace-pre-wrap">
            {result}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPrompting;
