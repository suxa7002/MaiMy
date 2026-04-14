import { GalleryItem, Quote, Biography } from '../types';
import { INITIAL_GALLERY, INITIAL_QUOTES, INITIAL_BIO } from '../constants';

const KEYS = {
  GALLERY: 'mai_gallery',
  QUOTES: 'mai_quotes',
  BIO: 'mai_bio',
  AUTH: 'mai_auth'
};

export const storage = {
  getGallery: (): GalleryItem[] => {
    const data = localStorage.getItem(KEYS.GALLERY);
    return data ? JSON.parse(data) : INITIAL_GALLERY;
  },
  saveGallery: (items: GalleryItem[]) => {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(items));
  },
  
  getQuotes: (): Quote[] => {
    const data = localStorage.getItem(KEYS.QUOTES);
    return data ? JSON.parse(data) : INITIAL_QUOTES;
  },
  saveQuotes: (quotes: Quote[]) => {
    localStorage.setItem(KEYS.QUOTES, JSON.stringify(quotes));
  },
  
  getBio: (): Biography => {
    const data = localStorage.getItem(KEYS.BIO);
    return data ? JSON.parse(data) : INITIAL_BIO;
  },
  saveBio: (bio: Biography) => {
    localStorage.setItem(KEYS.BIO, JSON.stringify(bio));
  },

  isLoggedIn: (): boolean => {
    return localStorage.getItem(KEYS.AUTH) === 'true';
  },
  login: (user: string, pass: string): boolean => {
    if (user === 'root' && pass === 'admin123') {
      localStorage.setItem(KEYS.AUTH, 'true');
      return true;
    }
    return false;
  },
  logout: () => {
    localStorage.removeItem(KEYS.AUTH);
  }
};
