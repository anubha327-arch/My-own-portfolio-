
import { MenuItem, Specialty } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    title: 'Velvet Flat White',
    description: 'A rich, creamy classic made with our signature micro-roasted espresso and micro-foam milk.',
    tags: ['Classic', 'Creamy', 'Hot'],
    imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800&h=500',
    link: '#',
    tastingNotes: 'Notes of dark chocolate and toasted hazelnuts with a silky finish.',
    origin: 'Ethically sourced from Minas Gerais, Brazil.'
  },
  {
    id: '2',
    title: 'Kyoto Cold Brew',
    description: 'Slow-dripped for 12 hours through glass towers to preserve delicate floral notes and low acidity.',
    tags: ['Cold', 'Floral', 'Signature'],
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800&h=500',
    link: '#',
    tastingNotes: 'Bright citrus start with a clean, jasmine-like floral aftertaste.',
    origin: 'Single origin Yirgacheffe, Ethiopia.'
  },
  {
    id: '3',
    title: 'Spiced Oat Latte',
    description: 'A cozy blend of cinnamon, cardamom, and nutmeg whisked into creamy oat milk and espresso.',
    tags: ['Vegan', 'Spiced', 'Autumnal'],
    imageUrl: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=800&h=500',
    link: '#',
    tastingNotes: 'Warm aromatic spices balanced by the natural sweetness of roasted oats.',
    origin: 'Blend of Sumatran and Colombian beans.'
  }
];

export const SPECIALTIES: Specialty[] = [
  { name: 'Micro-Batch Roasting', rating: 98, category: 'Brewing' },
  { name: 'Direct Trade Sourcing', rating: 100, category: 'Sourcing' },
  { name: 'Latte Art Mastery', rating: 95, category: 'Brewing' },
  { name: 'Cozy Workspace Vibe', rating: 92, category: 'Vibe' },
  { name: 'Sourdough Pastries', rating: 90, category: 'Bakery' },
  { name: 'Ethical Supply Chain', rating: 100, category: 'Sourcing' },
  { name: 'Pour-Over Precision', rating: 96, category: 'Brewing' },
  { name: 'Community Events', rating: 85, category: 'Vibe' }
];

export const BIO_SYSTEM_PROMPT = `You are a sophisticated AI Sommelier and Barista for "Aura Coffee Roasters". 
Given keywords about a user's mood or preference, generate a "Coffee Recommendation".
Format the output as a JSON with a "headline" (a catchy drink name) and a "bio" (a poetic description of the drink and why it fits their mood).
Tone: Warm, artisanal, and inviting.`;

export const CHAT_SYSTEM_PROMPT = `You are the Digital Barista for "Aura Coffee Roasters". 
Your goal is to help customers find their perfect drink. 
Aura Coffee offers: Velvet Flat White, Kyoto Cold Brew, Spiced Oat Latte, and various seasonal treats.
We focus on sustainable sourcing and micro-batch roasting.
Be friendly, knowledgeable about coffee origins, and always ready to suggest a pastry pairing!`;
