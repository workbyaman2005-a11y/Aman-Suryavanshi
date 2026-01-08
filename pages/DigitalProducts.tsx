
import React from 'react';
import { Language } from '../types.ts';

// Fix: Add lang to props to satisfy App.tsx type requirements
const DigitalProducts: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const products = [
    { title: 'Cinematic LUTs Pack', price: '₹499', type: 'Editing', icon: '🎨' },
    { title: 'YouTube Growth Blueprint', price: '₹999', type: 'E-book', icon: '📈' },
    { title: 'AI Automation Templates', price: '₹1499', type: 'System', icon: '🤖' },
    { title: 'SkillMitra Pro Membership', price: '₹2499', type: 'Access', icon: '👑' },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-amber-400">Digital Marketplace 💰</h2>
        <p className="text-amber-100/60">Turn your knowledge into passive income assets.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <div key={i} className="diwali-card p-6 rounded-2xl border-amber-500/20 flex flex-col items-center text-center group hover:bg-amber-900/40 transition-all">
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{p.icon}</div>
            <h3 className="font-bold text-amber-400 mb-1">{p.title}</h3>
            <span className="text-xs text-amber-500 uppercase font-bold mb-4">{p.type}</span>
            <div className="mt-auto pt-4 border-t border-amber-500/10 w-full">
              <span className="text-2xl font-black text-amber-100">{p.price}</span>
              <button className="w-full mt-4 py-2 bg-amber-600 hover:bg-amber-500 rounded-lg text-sm font-bold">Buy Now</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-amber-900/20 p-8 rounded-3xl border border-amber-500/20">
        <h3 className="text-xl font-bold text-amber-400 mb-4 text-center underline">How to Create your own Digital Products</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="text-amber-400 font-bold">1. Find a Problem</div>
            <p className="text-sm text-amber-100/60">Identify a common hurdle your target audience faces every day.</p>
          </div>
          <div className="space-y-2">
            <div className="text-amber-400 font-bold">2. Package the Solution</div>
            <p className="text-sm text-amber-100/60">Create a PDF, Video course, or a Template that solves it fast.</p>
          </div>
          <div className="space-y-2">
            <div className="text-amber-400 font-bold">3. Automate Sales</div>
            <p className="text-sm text-amber-100/60">Use landing pages and payment gateways to sell while you sleep.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalProducts;
