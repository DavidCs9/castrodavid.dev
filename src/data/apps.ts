export interface App {
  name: string;
  host: string;
  description: string;
  access: 'open' | 'login';
}

export const apps: App[] = [
  {
    name: 'Ragdojo',
    host: 'ragdojo.castrodavid.dev',
    description: 'Turn-based ragdoll fights in your phone’s browser.',
    access: 'open',
  },
  {
    name: 'Coffee Dates',
    host: 'coffees.castrodavid.dev',
    description: 'A scrapbook of coffee shops worth remembering.',
    access: 'open',
  },
  {
    name: 'DSA Ready',
    host: 'dsa.castrodavid.dev',
    description: 'One focused NeetCode 150 problem every day.',
    access: 'login',
  },
  {
    name: 'Kindle Papers',
    host: 'kindle.castrodavid.dev',
    description: 'Turns scientific PDFs into Kindle-friendly EPUBs.',
    access: 'login',
  },
  {
    name: 'Olbia',
    host: 'finance.castrodavid.dev',
    description: 'Personal finance, from daily spending to net worth.',
    access: 'login',
  },
  {
    name: 'Árbol familiar',
    host: 'arbol.castrodavid.dev',
    description: 'Family history, every fact tied to its source.',
    access: 'login',
  },
  {
    name: 'Gym',
    host: 'gym.castrodavid.dev',
    description: 'Personal gym reference.',
    access: 'login',
  },
];
