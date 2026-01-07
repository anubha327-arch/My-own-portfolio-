
import React, { useState, useEffect } from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterStatus('loading');
    
    try {
      await fetch('https://formspree.io/f/xdakqzwr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          form_type: 'Newsletter Signup',
          email: newsletterEmail 
        })
      });
      setNewsletterStatus('success');
      setNewsletterEmail('');
      setTimeout(() => setNewsletterStatus('idle'), 3000);
    } catch (error) {
      setNewsletterStatus('idle');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0e14]">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-effect py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <span className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white text-lg">A</span>
            <span className="gradient-text">Aura</span><span className="text-slate-200">Roasters</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#home" className="hover:text-amber-400 transition-colors">Home</a>
            <a href="#projects" className="hover:text-amber-400 transition-colors">Menu</a>
            <a href="#skills" className="hover:text-amber-400 transition-colors">Our Craft</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">Find Us</a>
          </div>
          <a href="#contact" className="px-5 py-2 bg-amber-600 hover:bg-amber-500 rounded-full text-sm font-semibold transition-all shadow-lg shadow-amber-600/20">
            Order Now
          </a>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="py-20 border-t border-slate-800 bg-[#080a0f]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="col-span-1">
              <div className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-6">
                <span className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white text-lg">A</span>
                <span className="gradient-text">Aura</span><span className="text-slate-200">Roasters</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Ethically sourced. Locally roasted. Dedicated to the craft of exceptional coffee and the community that drinks it.
              </p>
              <div className="text-slate-400 text-sm font-medium">Open Daily: 7am - 8pm</div>
            </div>

            <div className="col-span-1">
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#home" className="hover:text-amber-400 transition-colors">Our Story</a></li>
                <li><a href="#projects" className="hover:text-amber-400 transition-colors">Seasonal Menu</a></li>
                <li><a href="#skills" className="hover:text-amber-400 transition-colors">Brewing Guides</a></li>
                <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact & Location</a></li>
              </ul>
            </div>

            <div className="col-span-1">
              <h4 className="text-white font-bold mb-6">Join the Aroma</h4>
              <p className="text-slate-500 text-sm mb-6">Get early access to our seasonal single-origin releases and brewing tips.</p>
              <form onSubmit={handleNewsletterSubmit} className="relative">
                <input 
                  type="email" 
                  name="newsletter_email"
                  required
                  placeholder="email@example.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-5 py-3.5 text-sm text-slate-200 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all"
                />
                <button 
                  type="submit"
                  disabled={newsletterStatus !== 'idle'}
                  className="absolute right-2 top-2 bottom-2 px-4 bg-amber-600 hover:bg-amber-500 rounded-lg text-xs font-bold transition-all disabled:opacity-50"
                >
                  {newsletterStatus === 'loading' ? '...' : newsletterStatus === 'success' ? '✓' : 'Join'}
                </button>
              </form>
              {newsletterStatus === 'success' && <p className="text-emerald-500 text-[10px] mt-2 font-bold animate-in fade-in">Welcome to the inner circle!</p>}
            </div>
          </div>
          
          <div className="pt-12 border-t border-slate-900 text-center">
            <p className="text-slate-600 text-[10px] uppercase tracking-widest">
              © {new Date().getFullYear()} Aura Coffee Roasters • Handcrafted with Precision
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
