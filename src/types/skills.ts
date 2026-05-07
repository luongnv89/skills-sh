export interface Skill {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  url: string;
}

export const CATEGORIES = [
  'Development',
  'Design',
  'Productivity',
  'DevOps',
  'Security',
  'Data',
  'Marketing',
  'Research',
] as const;

export type Category = typeof CATEGORIES[number];