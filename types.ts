
export interface MenuItem {
  id: string;
  title: string;
  description: string;
  tags: string[]; // e.g. ["Dairy Free", "Hot", "Signature"]
  imageUrl: string;
  link: string;
  tastingNotes: string;
  origin: string;
}

export interface Specialty {
  name: string;
  rating: number; // For the progress bar aesthetic
  category: 'Brewing' | 'Sourcing' | 'Vibe' | 'Bakery';
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
