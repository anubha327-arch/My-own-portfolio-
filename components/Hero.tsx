
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const Hero: React.FC = () => {
  const [keywords, setKeywords] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<{ headline: string, bio: string } | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keywords.trim()) return;
    setIsGenerating(true);

    // Run AI Generation and Formspree logging in parallel
    const aiPromise = geminiService.generateBio(keywords);
    
    // Log preference to Formspree for business analytics
    const logPromise = fetch('https://formspree.io/f/xdakqzwr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        form_type: 'Flavor Profiler Inquiry',
        customer_preference: keywords 
      })
    });

    const [result] = await Promise.all([aiPromise, logPromise.catch(() => null)]);
    
    if (result) setAiResult(result);
    setIsGenerating(false);
  };

  return (
    <section id="home" className="pt-32 pb-20 px-6 relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=40&w=1920')] bg-cover bg-fixed bg-center">
      <div className="absolute inset-0 bg-[#0b0e14]/85 backdrop-blur-[2px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            A Perfect Cup, <span className="text-amber-500">Every Single Time</span>.
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
            Welcome to Aura Roasters. We treat every bean as a masterpiece, roasting in micro-batches to unlock the hidden soul of every harvest.
          </p>

          <div className="glass-effect p-8 rounded-[2.5rem] mb-12 border-amber-500/20 shadow-2xl">
            <h3 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-4">Personalized Flavor Profiler</h3>
            <p className="text-slate-400 text-sm mb-4 italic">Tell us your mood or flavor preference, and our AI Barista will craft your recommendation.</p>
            <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4">
              <input 
                type="text" 
                name="preference"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g. Rainy morning, dark chocolate, bold..."
                className="flex-grow bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all placeholder:text-slate-600"
              />
              <button 
                type="submit"
                disabled={isGenerating}
                className="px-10 py-4 bg-amber-600 text-white font-bold rounded-2xl hover:bg-amber-500 transition-all disabled:opacity-50 shadow-xl shadow-amber-600/30"
              >
                {isGenerating ? 'Brewing Recommendation...' : 'Profile My Drink'}
              </button>
            </form>

            {aiResult && (
              <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-amber-600/5 p-6 rounded-2xl border border-amber-500/10">
                <h4 className="text-2xl font-bold text-amber-400">✨ Your Match: {aiResult.headline}</h4>
                <p className="text-slate-300 italic leading-relaxed text-lg">"{aiResult.bio}"</p>
                <button 
                  onClick={() => setAiResult(null)}
                  className="text-xs text-slate-500 hover:text-amber-400 underline transition-colors"
                >
                  Reset Profiler
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
