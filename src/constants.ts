import { GalleryItem, Quote, Relationship, Biography, MediaItem } from './types';

export const INITIAL_GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://picsum.photos/seed/mai1/800/1200', title: 'Bunny Girl Suit', description: 'anime' },
  { id: '2', url: 'https://picsum.photos/seed/mai2/800/1200', title: 'School Uniform', description: 'anime' },
  { id: '3', url: 'https://picsum.photos/seed/mai3/800/1200', title: 'Winter Coat', description: 'scenes' },
  { id: '4', url: 'https://picsum.photos/seed/mai4/800/1200', title: 'Summer Dress', description: 'fanart' },
  { id: '5', url: 'https://picsum.photos/seed/mai5/800/1200', title: 'Library Encounter', description: 'scenes' },
  { id: '6', url: 'https://picsum.photos/seed/mai6/800/1200', title: 'Stargazing', description: 'scenes' },
  { id: '7', url: 'https://picsum.photos/seed/mai7/800/1200', title: 'Beach Day', description: 'fanart' },
  { id: '8', url: 'https://picsum.photos/seed/mai8/800/1200', title: 'Evening Walk', description: 'anime' },
  { id: '9', url: 'https://picsum.photos/seed/mai9/800/1200', title: 'Classroom', description: 'scenes' },
  { id: '10', url: 'https://picsum.photos/seed/mai10/800/1200', title: 'Festival', description: 'fanart' },
  { id: '11', url: 'https://picsum.photos/seed/mai11/800/1200', title: 'Rainy Day', description: 'scenes' },
  { id: '12', url: 'https://picsum.photos/seed/mai12/800/1200', title: 'Sunset', description: 'anime' },
  { id: '13', url: 'https://picsum.photos/seed/mai13/800/1200', title: 'Portrait', description: 'fanart' },
  { id: '14', url: 'https://picsum.photos/seed/mai14/800/1200', title: 'Autumn', description: 'scenes' },
  { id: '15', url: 'https://picsum.photos/seed/mai15/800/1200', title: 'Morning', description: 'anime' },
  { id: '16', url: 'https://picsum.photos/seed/mai16/800/1200', title: 'Night Sky', description: 'fanart' },
  { id: '17', url: 'https://picsum.photos/seed/mai17/800/1200', title: 'Cafe', description: 'scenes' },
  { id: '18', url: 'https://picsum.photos/seed/mai18/800/1200', title: 'Winter', description: 'anime' },
  { id: '19', url: 'https://picsum.photos/seed/mai19/800/1200', title: 'Spring', description: 'fanart' },
  { id: '20', url: 'https://picsum.photos/seed/mai20/800/1200', title: 'Summer', description: 'scenes' },
];

export const INITIAL_QUOTES: Quote[] = [
  { id: '1', text: "I'm more of a rascal than you think.", context: 'To Sakuta Azusagawa' },
  { id: '2', text: "Forget what you saw today. Also, don't have anything to do with me under any circumstances.", context: 'First meeting in the library' },
  { id: '3', text: "I want to be with you. I want to hold your hand. I want to kiss you. I want to be your girlfriend.", context: 'Confession' },
  { id: '4', text: "It's not like I'm doing this for you. I'm doing it for myself.", context: 'Classic Tsundere' },
  { id: '5', text: "The world is much more beautiful than you think.", context: 'Reflective' },
  { id: '6', text: "I'll always be by your side, even if you can't see me.", context: 'Emotional' },
  { id: '7', text: "Being forgotten is worse than being hated.", context: 'Adolescence Syndrome' },
  { id: '8', text: "You're a real rascal, Sakuta-kun.", context: 'Playful' }
];

export const RELATIONSHIPS: Relationship[] = [
  {
    id: '1',
    name: 'Sakuta Azusagawa',
    role: 'Boyfriend / Protagonist',
    description: 'The only person who could see her when she was invisible. Their bond is the core of the series.',
    imageUrl: 'https://picsum.photos/seed/sakuta/400/400'
  },
  {
    id: '2',
    name: 'Kaede Azusagawa',
    role: 'Sister-in-law (to be)',
    description: "Sakuta's younger sister who Mai cares for deeply.",
    imageUrl: 'https://picsum.photos/seed/kaede/400/400'
  },
  {
    id: '3',
    name: 'Nodoka Toyohama',
    role: 'Half-sister',
    description: 'An idol and Mai\'s younger half-sister. They had a complex relationship that eventually healed.',
    imageUrl: 'https://picsum.photos/seed/nodoka/400/400'
  }
];

export const INITIAL_BIO: Biography = {
  content: "Mai Sakurajima is a famous actress and high school student. She is known for her role as a child actress and her subsequent hiatus from the entertainment industry. Her life takes a dramatic turn when she develops 'Adolescence Syndrome', causing her to become invisible to everyone around her, except for Sakuta Azusagawa.",
  timeline: [
    { year: 'Childhood', event: 'Started career as a child actress, becoming a national sensation.' },
    { year: 'Middle School', event: 'Took a hiatus from acting due to pressure and her mother\'s management.' },
    { year: 'High School Year 1', event: 'Enrolled in Minegahara High School, living a quiet life.' },
    { year: 'High School Year 2', event: 'Developed Adolescence Syndrome; met Sakuta in the library while wearing a bunny girl outfit.' },
    { year: 'Present', event: 'Returned to acting while balancing her relationship and school life.' }
  ]
};

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: '1',
    title: 'Official Trailer',
    type: 'video',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
    thumbnail: 'https://picsum.photos/seed/trailer/400/225'
  },
  {
    id: '2',
    title: 'Character Song',
    type: 'link',
    url: '#',
    thumbnail: 'https://picsum.photos/seed/song/400/225'
  }
];
