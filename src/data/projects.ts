export type ProjectCategory = 'Brand' | 'Film' | 'Social';

export interface Project {
  id: string;
  client: string;
  title: string;
  category: string;
  video: string; 
  thumbnail: string; 
  aspectRatio: "9:16" | "16:9";
  section: 'barstock' | 'barbank' | 'sehej' | 'old-film' | 'more-film';
}

export const projects: Project[] = [
  // BARSTOCK EXCHANGE (9:16) - From Google Doc
  {
    id: "barstock-1",
    client: "BARSTOCK EXCHANGE",
    title: "Reel 01",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLXLg1fz6h4/",
    thumbnail: "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barstock",
  },
  {
    id: "barstock-2",
    client: "BARSTOCK EXCHANGE",
    title: "Reel 02",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLm_3RxzotM/",
    thumbnail: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barstock",
  },
  {
    id: "barstock-3",
    client: "BARSTOCK EXCHANGE",
    title: "Reel 03",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLzqNQqTZeW/",
    thumbnail: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barstock",
  },
  {
    id: "barstock-4",
    client: "BARSTOCK EXCHANGE",
    title: "Reel 04",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DL40An6zxJX/",
    thumbnail: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barstock",
  },
  {
    id: "barstock-5",
    client: "BARSTOCK EXCHANGE",
    title: "Reel 05",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DMAaLaCTxzj/",
    thumbnail: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barstock",
  },

  // BARBANK (9:16) - From Google Doc
  {
    id: "barbank-1",
    client: "BARBANK",
    title: "Reel 01",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLICPxNz-ne/",
    thumbnail: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barbank",
  },
  {
    id: "barbank-2",
    client: "BARBANK",
    title: "Reel 02",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLSRfLmTl8B/",
    thumbnail: "https://images.unsplash.com/photo-1470337458703-415120a41733?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barbank",
  },
  {
    id: "barbank-3",
    client: "BARBANK",
    title: "Reel 03",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLXL4SlTSMB/",
    thumbnail: "https://images.unsplash.com/photo-1470337458703-415120a41733?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barbank",
  },
  {
    id: "barbank-4",
    client: "BARBANK",
    title: "Reel 04",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLceIsXTGTl/",
    thumbnail: "https://images.unsplash.com/photo-1470337458703-415120a41733?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barbank",
  },
  {
    id: "barbank-5",
    client: "BARBANK",
    title: "Reel 05",
    category: "Social Media / Reels",
    video: "https://www.instagram.com/reel/DLmzwocMUYE/",
    thumbnail: "https://images.unsplash.com/photo-1470337458703-415120a41733?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "barbank",
  },

  // SEHEJ (9:16) - Google Drive Folder link provided
  {
    id: "sehej-1",
    client: "SEHEJ",
    title: "Sehej Edits",
    category: "Social Media / Reels",
    video: "https://drive.google.com/drive/folders/1mnL7W5U29olZTB9040cuKBCCcdBGPpKw",
    thumbnail: "https://images.unsplash.com/photo-1516280440502-864756855169?q=80&w=600&auto=format&fit=crop", 
    aspectRatio: "9:16",
    section: "sehej",
  },

  // FILM EDITS - OLD FILM EDITS (16:9)
  {
    id: "old-film-1",
    client: "PERSONAL",
    title: "Old Film Edits Folder",
    category: "Cinematic Edits",
    video: "https://drive.google.com/drive/folders/19wybPo13PUuEUQRwp127qa7f0WkNQ-Wu?usp=sharing", 
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop", 
    aspectRatio: "16:9",
    section: "old-film",
  },

  // FILM EDITS - MORE FILM EDITS (16:9)
  {
    id: "more-film-1",
    client: "PERSONAL",
    title: "More Film Edits Folder",
    category: "Cinematic Edits",
    video: "https://drive.google.com/drive/folders/1lHdBdgtxybZ91zAasl_zjibmkcE3bavH?usp=sharing", 
    thumbnail: "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=1200&auto=format&fit=crop", 
    aspectRatio: "16:9",
    section: "more-film",
  },
];
