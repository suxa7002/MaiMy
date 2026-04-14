export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  description?: string;
}

export interface Quote {
  id: string;
  text: string;
  context?: string;
}

export interface Relationship {
  id: string;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
}

export interface Biography {
  content: string;
  timeline: {
    year: string;
    event: string;
  }[];
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'video' | 'link';
  url: string;
  thumbnail: string;
}
