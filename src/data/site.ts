import type { ImageMetadata } from 'astro';
import schoolPlatform from '../assets/products/school-platform.png';
import veryplace from '../assets/products/veryplace.png';

export type Product = {
  name: string;
  summary: string;
  features: string[];
  status: string;
  image: ImageMetadata;
  imageAlt: string;
  link: { label: string; url: string };
  sourceUrl: string;
};

export const site = {
  name: 'Rorfost',
  tagline: 'Software that gets to the point',
  description:
    'Rorfost is a small, independent software studio. We make VeryPlace and Rorfost School Platform.',
  githubUrl: 'https://github.com/Rorfost',
};

export const products: Product[] = [
  {
    name: 'VeryPlace',
    summary:
      'Put notes, files, tasks and links about one topic in one collection. Keep it private, or share all of it with one link.',
    features: [
      'Share a text or a link without an account',
      'Add a password or an end date to anything you share',
      'Collect things from other people, and vote on them',
    ],
    status: 'Early development. Open source under AGPL-3.0.',
    image: veryplace,
    imageAlt:
      'VeryPlace home page with the headline “Put anything together. Share it with one link.”',
    link: { label: 'Open VeryPlace', url: 'https://veryplace.vercel.app' },
    sourceUrl: 'https://github.com/Rorfost/veryplace',
  },
  {
    name: 'School Platform',
    summary:
      'A website for a primary or secondary school, in Gujarati first, with one simple panel where the principal runs it.',
    features: [
      'Families look up exam results and print them on one page',
      'Students find notices, study materials and downloads',
      'The principal imports marks from an Excel file',
    ],
    status: 'Version 1.0. Live at Kamboi Primary School.',
    image: schoolPlatform,
    imageAlt:
      'School Platform tools page in Gujarati, with calculators for age, dates, attendance and marks',
    link: {
      label: 'Visit the Kamboi school site',
      url: 'https://kamboi-school.pages.dev',
    },
    sourceUrl: 'https://github.com/Rorfost/school-platform',
  },
];

export const principles = [
  {
    title: 'Keep it simple',
    text: 'You should know what to do the first time you open it.',
  },
  {
    title: 'Build to learn',
    text: 'Every product starts as an experiment. We keep the ones worth using.',
  },
  {
    title: 'Improve step by step',
    text: 'We release something small that works, then make it better.',
  },
  {
    title: 'Work in the open',
    text: 'The code of both products is on GitHub, where anyone can read it.',
  },
];

export const navigation = [
  { label: 'Products', href: '/#products' },
  { label: 'How we work', href: '/#how-we-work' },
  { label: 'Brand', href: '/brand' },
  { label: 'GitHub', href: site.githubUrl },
];

export const colors = [
  { name: 'Ink', hex: '#0B1020', use: 'Logo, text and dark areas' },
  { name: 'Blue', hex: '#3D5AFE', use: 'The o, buttons and bold areas' },
  { name: 'Sky', hex: '#7C93FF', use: 'Takes the place of Blue on Ink' },
  { name: 'Mist', hex: '#F1F4FC', use: 'Quiet backgrounds' },
  { name: 'White', hex: '#FFFFFF', use: 'Pages, and the logo on Ink' },
];
