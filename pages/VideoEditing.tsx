
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Language } from '../types.ts';

// Fix: Add lang to props to satisfy App.tsx type requirements
const VideoEditing: React.FC<{ onBack: () => void, lang: Language }> = ({ onBack, lang }) => {
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const checkAndOpenKey = async () => {
    // Note: window.aistudio is assumed to be available as per system instructions
    if (!(await (window as any).aistudio.hasSelectedApiKey())) {
      await (window as any).aistudio.openSelectKey();
    }
    return true;
  };

  const handleGenerateVideo = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      await checkAndOpenKey();
      // Fix: Always use new GoogleGenAI({ apiKey: process.env.API_KEY }) right before call
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        // Fix: Use process.env.API_KEY directly in download URL
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
      }
    } catch (error) {
      console.error("Video Generation Error:", error);
      alert("Please ensure you have selected a valid paid project API key for Video generation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-amber-400">Video Editing & AI Generation 🎬</h2>
        <p className="text-amber-100/60">Learn to cut, color, and generate cinematic clips.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="diwali-card p-6 rounded-2xl space-y-4 border-amber-500/20">
          <h3 className="text-xl font-bold text-amber-400">Generate B-Roll with AI</h3>
          <p className="text-sm text-amber-100/60 italic">Requires a paid Google Cloud project API key.</p>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A slow cinematic drone shot of a misty forest during sunrise..."
            className="w-full h-32 bg-amber-950/40 border border-amber-500/30 rounded-xl p-4 text-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
          <button
            onClick={handleGenerateVideo}
            disabled={loading}
            className="w-full py-3 bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 text-white font-bold rounded-xl transition-all"
          >
            {loading ? 'Cooking your video (Wait ~2 min)...' : 'Generate Video 🎥'}
          </button>
        </div>

        <div className="aspect-video bg-amber-900/20 border-2 border-dashed border-amber-500/30 rounded-2xl flex items-center justify-center overflow-hidden">
          {videoUrl ? (
            <video src={videoUrl} controls className="w-full h-full object-contain" />
          ) : (
            <div className="text-center p-8 opacity-40">
              <div className="text-5xl mb-2">🎞️</div>
              <p>{loading ? 'Hold tight, magic is happening...' : 'Generated video will appear here.'}</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-amber-900/10 p-6 rounded-2xl border border-amber-500/10">
        <h4 className="text-amber-400 font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">🔥</span> Top Editing Skills to Learn:
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="p-3 bg-amber-950/40 rounded-lg">J-Cuts & L-Cuts</div>
          <div className="p-3 bg-amber-950/40 rounded-lg">Color Grading</div>
          <div className="p-3 bg-amber-950/40 rounded-lg">Audio Balancing</div>
          <div className="p-3 bg-amber-950/40 rounded-lg">Dynamic Captions</div>
        </div>
      </div>
    </div>
  );
};

export default VideoEditing;
