
import React from 'react';
import { Language } from '../types.ts';

// Fix: Add lang to props to satisfy App.tsx type requirements
const AIProductivity: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const tools = [
    { name: 'Motion', category: 'Scheduling', desc: 'AI that plans your day automatically.' },
    { name: 'Fireflies', category: 'Meetings', desc: 'Transcribe and summarize every zoom call.' },
    { name: 'Jasper', category: 'Writing', desc: 'Accelerate blog and social media posting.' },
    { name: 'Gamma', category: 'Presentations', desc: 'Create decks from simple text prompts.' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-3xl font-bold text-amber-400">AI Productivity Engine ⚡</h2>
        <p className="text-amber-100/60 leading-relaxed">
          Stop working hard, start working smart. Leverage the latest AI tools to reclaim 10+ hours of your week.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {tools.map((tool, i) => (
          <div key={i} className="diwali-card p-6 rounded-2xl border-amber-500/20 flex gap-6 hover:translate-y-[-4px] transition-transform">
            <div className="w-16 h-16 bg-amber-600/20 rounded-xl flex items-center justify-center text-3xl shrink-0">
              🛠️
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-amber-400">{tool.name}</h3>
                <span className="text-[10px] bg-amber-500/20 px-2 py-0.5 rounded text-amber-500 font-bold uppercase">{tool.category}</span>
              </div>
              <p className="text-sm text-amber-100/60">{tool.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="diwali-card p-8 rounded-3xl border-amber-500/30">
        <h3 className="text-xl font-bold text-amber-400 mb-6 flex items-center gap-2">
          <span>🧠</span> 3 Habits of High-Performance AI Users
        </h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold shrink-0">1</div>
            <div>
              <h4 className="font-bold text-amber-100">Batch Your Queries</h4>
              <p className="text-sm text-amber-100/60">Don't use AI for one-off tasks. Group similar tasks and run them through a single specialized prompt to maintain context.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold shrink-0">2</div>
            <div>
              <h4 className="font-bold text-amber-100">Build Your Prompt Library</h4>
              <p className="text-sm text-amber-100/60">Save every prompt that works well. Use tools like Notion or Obsidian to organize your AI "spells".</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold shrink-0">3</div>
            <div>
              <h4 className="font-bold text-amber-100">Human-in-the-Loop</h4>
              <p className="text-sm text-amber-100/60">AI generates 80%, you edit the final 20%. This ensures your unique voice and quality standard are never lost.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIProductivity;
