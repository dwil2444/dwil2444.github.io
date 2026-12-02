export interface SaliencyData {
  labels: [string, string];
  summaries: { baseline: string; contrastive: string };
  regions: {
    label: string;
    x: number;
    y: number;
    radius: number;
    baseline: [number, number];
    contrastive: [number, number];
  }[];
}

export interface SyntaxData {
  examples: {
    label: string;
    answer: string;
    variants: { label: string; prompt: string; accuracy: number }[];
  }[];
}

export const saliency: SaliencyData = {
  labels: ['Sailboat', 'Motorboat'],
  summaries: {
    baseline: 'Baseline: both maps emphasize the hull.',
    contrastive: 'Contrastive: the sail and motor provide distinct evidence for each class.',
  },
  regions: [
    { label: 'Sail', x: 200, y: 92, radius: 39, baseline: [.73, .63], contrastive: [.94, .06] },
    { label: 'Hull', x: 220, y: 155, radius: 42, baseline: [.91, .92], contrastive: [.12, .13] },
    { label: 'Motor', x: 283, y: 158, radius: 23, baseline: [.45, .69], contrastive: [.08, .92] },
    { label: 'Water', x: 135, y: 184, radius: 25, baseline: [.42, .49], contrastive: [.04, .06] },
  ],
};

export const syntax: SyntaxData = {
  examples: [
    { label: 'Book inventory', answer: '17 books', variants: [
      { label: 'Direct', prompt: 'Maya starts with 24 books. She gives away 7. How many does she have left?', accuracy: 90 },
      { label: 'Reordered', prompt: 'After giving away 7 books, how many does Maya have left if she started with 24?', accuracy: 76 },
      { label: 'Embedded clause', prompt: 'How many of the 24 books Maya started with are still hers after she gives away 7?', accuracy: 58 },
    ] },
    { label: 'Train tickets', answer: '36 tickets', variants: [
      { label: 'Direct', prompt: 'A group buys 4 packs of 9 tickets each. How many tickets does it buy?', accuracy: 94 },
      { label: 'Reordered', prompt: 'How many tickets does the group buy if each of the 4 packs contains 9 tickets?', accuracy: 83 },
      { label: 'Embedded clause', prompt: 'How many tickets are in the packs that the group buys, if the 4 packs each contain 9?', accuracy: 67 },
    ] },
  ],
};
