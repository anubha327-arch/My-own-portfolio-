
import React, { useState } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import SkillsSection from './components/SkillsSection';
import AIAssistant from './components/AIAssistant';
import { MENU_ITEMS } from './constants';

const App: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return String(email).toLowerCase().match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formState.name || !formState.email || !formState.message) {
      setFormError('Please fill in all fields.');
      return;
    }

    if (!validateEmail(formState.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xdakqzwr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formState)
      });

      if (response.ok) {
        setIsSubmitting(false);
        setSubmitted(true);
        setFormState({ name: '', email: '', message: '' });
      } else {
        const data = await response.json();
        setIsSubmitting(false);
        setFormError(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setIsSubmitting(false);
      setFormError('Network error. Please check your connection and try again.');
    }
  };

  return (
    <Layout>
      <Hero />
      
      {/* Menu Section */}
      <section id="projects" className="py-40 px-6 relative bg-[#0b0e14]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="max-w-xl">
              <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.2em] mb-4">Current Selection</h2>
              <h3 className="text-4xl md:text-6xl font-bold tracking-tight text-white">Signature <span className="text-amber-500">Brews</span></h3>
            </div>
            <p className="text-slate-400 max-w-sm mb-2 text-lg leading-relaxed italic">
              "Coffee is a language in itself. We speak it fluently."
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-16 items-start">
            {MENU_ITEMS.map(item => (
              <ProjectCard key={item.id} project={item as any} />
            ))}
          </div>
        </div>
      </section>

      <SkillsSection />

      {/* Contact/Find Us Section */}
      <section id="contact" className="py-40 px-6 relative overflow-hidden bg-[#0b0e14]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.2em] mb-6">Visit Us</h2>
            <h3 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-white">Join us for a <span className="text-amber-500">Quiet Moment</span>.</h3>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Find us in the heart of the arts district. We'd love to brew you something special.
            </p>
          </div>

          <div className="glass-effect p-8 md:p-12 rounded-[3rem] shadow-2xl relative border-amber-500/10">
            {submitted ? (
              <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold mb-2">Thank You!</h4>
                <p className="text-slate-400">Your message has been received. We'll respond to your inquiry shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-amber-500 hover:text-amber-400 font-bold underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your Name"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-slate-200 focus:ring-2 focus:ring-amber-500/30"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="email@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-slate-200 focus:ring-2 focus:ring-amber-500/30"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Inquiry (Events, Catering, Feedback)</label>
                  <textarea 
                    name="message"
                    placeholder="How can we help make your coffee experience better?"
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="flex-grow bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-slate-200 focus:ring-2 focus:ring-amber-500/30 resize-none"
                  ></textarea>
                </div>

                <div className="md:col-span-2 flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
                  {formError && (
                    <p className="text-red-400 text-sm font-medium flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {formError}
                    </p>
                  )}
                  <div className="flex-grow"></div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-12 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-amber-600/20 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Sending...
                      </div>
                    ) : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <AIAssistant />
    </Layout>
  );
};

export default App;
