
import { ThemeType, ThemeConfig, Sermon, ChurchEvent, ChurchData } from './types.ts';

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
  
  welcomeTitle: "환영합니다",
  welcomeSubtext: "서광교회는 복음의 능력으로 삶을 변화시키고 세상에 빛을 전하는 사랑의 공동체입니다.",
  visionText: "모든 성도가 그리스도의 제자가 되어 세상을 변화시키는 믿음의 공동체",
  historyText: "30년 전 이 땅에 복음의 씨앗을 심고 오늘날까지 은혜로 성장해온 서광교회",
  leadershipText: "사랑과 헌신으로 성도들을 섬기며 하나님의 말씀을 전하는 사역자들",
  pastorGreeting: "주님의 평강이 여러분과 함께하시길 기원합니다. 서광교회는 누구에게나 열려 있는 안식처입니다. 상처받은 마음이 치유되고 새로운 소망을 발견하는 축복의 자리에 여러분을 초대합니다.",
  pastorName: "김다윗 담임목사",
  pastorTitle: "서광교회 당회장",
  pastorImage: "https://picsum.photos/seed/pastor/200",

  communityTitle: "서광 커뮤니티",
  communityIntro: "함께 나누고 성장하는 기쁨이 있는 곳입니다.",
  registrationTitle: "성도가 되어 주시겠습니까?",
  registrationSubtext: "하나님을 경험하고 이웃을 사랑하는 여정에 여러분을 초대합니다. 등록 안내 및 상담은 언제나 환영합니다.",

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
