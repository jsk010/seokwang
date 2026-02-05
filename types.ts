
export enum ThemeType {
  MODERN = 'MODERN',
  TRADITIONAL = 'TRADITIONAL',
  MINIMAL = 'MINIMAL'
}

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  thumbnail: string;
  videoUrl: string;
  category: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface ChurchData {
  heroTitle: string;
  heroHighlight: string;
  heroSubtext: string;
  heroImage: string;
  sermons: Sermon[];
  events: ChurchEvent[];
}

export interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  fontHeading: string;
  fontBody: string;
  rounded: string;
  bg: string;
}
