
import { ThemeType, ThemeConfig, Sermon, ChurchEvent, ChurchData } from './types';

export const THEME_CONFIGS: Record<ThemeType, ThemeConfig> = {
  [ThemeType.MODERN]: {
    primary: 'bg-indigo-600',
    secondary: 'text-indigo-600',
    accent: 'bg-indigo-100',
    fontHeading: 'font-sans font-extrabold',
    fontBody: 'font-sans',
    rounded: 'rounded-2xl',
    bg: 'bg-slate-50'
  },
  [ThemeType.TRADITIONAL]: {
    primary: 'bg-amber-800',
    secondary: 'text-amber-800',
    accent: 'bg-amber-50',
    fontHeading: 'font-serif font-bold',
    fontBody: 'font-serif',
    rounded: 'rounded-none',
    bg: 'bg-[#FCF9F2]'
  },
  [ThemeType.MINIMAL]: {
    primary: 'bg-black',
    secondary: 'text-black',
    accent: 'bg-gray-100',
    fontHeading: 'font-sans font-light tracking-tight',
    fontBody: 'font-sans',
    rounded: 'rounded-md',
    bg: 'bg-white'
  }
};

export const INITIAL_CHURCH_DATA: ChurchData = {
  heroTitle: "함께 밝게 빛나는",
  heroHighlight: "서광교회",
  heroSubtext: "세상의 소음 속에서 당신의 영혼이 쉴 수 있는 곳, 서광교회는 언제나 당신을 기다립니다.",
  heroImage: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=2000",
  sermons: [
    {
      id: '1',
      title: '새로운 시작을 위한 용기',
      speaker: '김다윗 목사',
      date: '2024.05.12',
      videoUrl: 'https://www.youtube.com/watch?v=7uV8-6xVpYg',
      thumbnail: '',
      category: '주일예배'
    },
    {
      id: '2',
      title: '함께 걷는 공동체의 기쁨',
      speaker: '이사랑 전도사',
      date: '2024.05.05',
      videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      thumbnail: '',
      category: '금요철야예배'
    },
    {
      id: '3',
      title: '고난 속에서 발견하는 소망',
      speaker: '박믿음 목사',
      date: '2024.04.28',
      videoUrl: 'https://www.youtube.com/watch?v=FjS-nE98W7w',
      thumbnail: '',
      category: '수요기도회'
    }
  ],
  events: [
    {
      id: 'e1',
      title: '여름 전교인 수련회',
      date: '2024.08.15',
      time: '오전 10:00',
      location: '강원도 평창 수련원',
      description: '온 가족이 함께 기도로 하나되는 시간입니다.',
      image: 'https://picsum.photos/seed/event1/800/600'
    },
    {
      id: 'e2',
      title: '지역사회 나눔 바자회',
      date: '2024.06.01',
      time: '오전 11:00',
      location: '교회 앞마당',
      description: '이웃 사랑을 실천하는 따뜻한 나눔의 장입니다.',
      image: 'https://picsum.photos/seed/event2/800/600'
    }
  ]
};
