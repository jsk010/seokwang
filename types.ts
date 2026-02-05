
export enum ThemeType {
  MODERN = 'MODERN',
  TRADITIONAL = 'TRADITIONAL',
  MINIMAL = 'MINIMAL'
}

export enum ViewType {
  HOME = 'HOME',
  WELCOME = 'WELCOME',
  SERMONS = 'SERMONS',
  COMMUNITY = 'COMMUNITY'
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
  // Home / Hero
  heroTitle: string;
  heroHighlight: string;
  heroSubtext: string;
  heroImage: string;
  
  // Welcome Page
  welcomeTitle: string;
  welcomeSubtext: string;
  visionText: string;
  historyText: string;
  leadershipText: string;
  pastorGreeting: string;
  pastorName: string;
  pastorTitle: string;
  pastorImage: string;
  
  // Community Page
  communityTitle: string;
  communityIntro: string;
  registrationTitle: string;
  registrationSubtext: string;
  
  // Lists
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
