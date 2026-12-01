export type Lang = 'zh' | 'en';

export const site = {
  name: 'Alex Tsang',
  initials: 'AT',
  email: 'alextsanghk@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alex-tsang-02713225/',
  avatar: '/avatar.jpg',
};

type Copy = {
  meta: { title: string; description: string };
  nav: { home: string; about: string; blog: string; portfolio: string; contact: string; soon: string };
  langSwitch: { label: string; aria: string };
  home: {
    eyebrow: string;
    greeting: string;
    tagline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    statYears: string;
    statYearsLabel: string;
    statFocus: string;
    statFocusLabel: string;
    highlightsTitle: string;
    highlights: { title: string; description: string; index: string }[];
    closingTitle: string;
    closingText: string;
    closingCta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    quote: string;
    intro: string;
    journeyTitle: string;
    journey: { role: string; detail: string; index: string }[];
    focusTitle: string;
    focus: { title: string; description: string }[];
    closingTitle: string;
    closingText: string;
    closingCta: string;
  };
  footer: { rights: string; built: string };
};

export const content: Record<Lang, Copy> = {
  zh: {
    meta: {
      title: 'Alex Tsang — AI 應用顧問',
      description: 'AI corporate deployment. 30+ 年企業 IT 經驗，協助企業將 AI 從概念落實到營運。',
    },
    nav: {
      home: '首頁',
      about: '關於我',
      blog: '文章',
      portfolio: '作品集',
      contact: '聯絡',
      soon: '即將推出',
    },
    langSwitch: { label: 'EN', aria: 'Switch to English' },
    home: {
      eyebrow: 'AI APPLICATION CONSULTANT',
      greeting: '你好，我是',
      tagline: 'AI corporate deployment',
      intro: '從企業 IT 工程師到產業顧問，30 年以上經驗，專注於把 AI 從願景轉化為可執行的部署方案。',
      primaryCta: '關於我',
      secondaryCta: '聯絡合作',
      statYears: '30+',
      statYearsLabel: '年產業經驗',
      statFocus: 'AI',
      statFocusLabel: '企業部署為核心',
      highlightsTitle: '我如何協助企業',
      highlights: [
        { index: '01', title: 'AI 部署策略', description: '從使用場景盤點到優先順序規劃，讓每一分 AI 投資對應具體業務目標。' },
        { index: '02', title: 'IT 與業務整合', description: '以 30+ 年技術與產業經驗，串連工程團隊與商業決策，縮短落差。' },
        { index: '03', title: '顧問陪伴', description: '由評估、規劃到上線，陪伴企業走過每一個關鍵決策點。' },
      ],
      closingTitle: '準備好開始了嗎？',
      closingText: '如果你正面對 AI 導入或 IT 轉型決策，歡迎直接聯絡我討論。',
      closingCta: '寄一封電郵',
    },
    about: {
      eyebrow: 'ABOUT ME',
      title: '跨域經驗，務實落地。',
      quote: 'From corporate IT engineer to IT consultant in the industry with 30+ year expertise.',
      intro: '我的職涯從企業 IT 工程師起步，累積 30 年以上產業經驗，長期以顧問身份協助企業處理技術與業務交織的問題。近年聚焦 AI 應用，關心的不是模型本身，而是它能否真正進入日常營運。',
      journeyTitle: '職涯軌跡',
      journey: [
        { index: '01', role: '企業 IT 工程師', detail: '在第一線建立系統與維運的紮實基礎。' },
        { index: '02', role: '產業 IT 顧問', detail: '從技術執行走向策略參與，處理跨域協作與決策。' },
        { index: '03', role: 'AI 應用顧問', detail: '專注 AI 在企業環境中的實際部署與落地。' },
      ],
      focusTitle: '專注領域',
      focus: [
        { title: 'AI 企業部署', description: '辨識高價值使用場景，規劃可行的導入路徑與衡量指標。' },
        { title: 'IT 策略顧問', description: '將技術能力對齊業務目標，協助做出可執行取捨。' },
        { title: '系統整合', description: '串連既有系統與新興工具，降低導入過程的摩擦。' },
      ],
      closingTitle: '一起討論你的下一步',
      closingText: '無論是初步探索或已有明確需求，都可以從一封電郵開始。',
      closingCta: '聯絡我',
    },
    footer: { rights: '版權所有', built: '以 Astro 建立' },
  },
  en: {
    meta: {
      title: 'Alex Tsang — AI Application Consultant',
      description: 'AI corporate deployment. 30+ years of enterprise IT experience turning AI from concept into operations.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      blog: 'Blog',
      portfolio: 'Work',
      contact: 'Contact',
      soon: 'Soon',
    },
    langSwitch: { label: '繁中', aria: '切換至繁體中文' },
    home: {
      eyebrow: 'AI APPLICATION CONSULTANT',
      greeting: 'Hello, I’m',
      tagline: 'AI corporate deployment',
      intro: 'From corporate IT engineer to industry consultant, with 30+ years of experience turning AI from vision into deployable plans.',
      primaryCta: 'About me',
      secondaryCta: 'Get in touch',
      statYears: '30+',
      statYearsLabel: 'years in the industry',
      statFocus: 'AI',
      statFocusLabel: 'deployment at the core',
      highlightsTitle: 'How I help',
      highlights: [
        { index: '01', title: 'AI deployment strategy', description: 'From use-case discovery to prioritisation, so every AI investment maps to a business goal.' },
        { index: '02', title: 'IT and business integration', description: 'Bridging engineering teams and commercial decisions with 30+ years of cross-domain experience.' },
        { index: '03', title: 'Hands-on advisory', description: 'From assessment through rollout, staying with you at each critical decision point.' },
      ],
      closingTitle: 'Ready to begin?',
      closingText: 'If you are weighing an AI adoption or IT transformation decision, let’s talk.',
      closingCta: 'Send an email',
    },
    about: {
      eyebrow: 'ABOUT ME',
      title: 'Cross-domain experience, practical delivery.',
      quote: 'From corporate IT engineer to IT consultant in the industry with 30+ year expertise.',
      intro: 'I began as a corporate IT engineer and have spent more than 30 years in the industry, advising organisations on problems where technology and business intersect. My recent focus is AI applications — less on the models themselves, more on whether they actually become part of daily operations.',
      journeyTitle: 'Career path',
      journey: [
        { index: '01', role: 'Corporate IT engineer', detail: 'Built a grounded foundation in systems and operations on the front line.' },
        { index: '02', role: 'Industry IT consultant', detail: 'Moved from execution into strategy, working across teams and decisions.' },
        { index: '03', role: 'AI application consultant', detail: 'Focused on real-world deployment of AI in enterprise environments.' },
      ],
      focusTitle: 'Areas of focus',
      focus: [
        { title: 'Enterprise AI deployment', description: 'Identifying high-value use cases and mapping a viable path, with measurable outcomes.' },
        { title: 'IT strategy advisory', description: 'Aligning technical capability to business goals and making trade-offs executable.' },
        { title: 'Systems integration', description: 'Connecting existing systems with new tools to reduce friction during adoption.' },
      ],
      closingTitle: 'Let’s discuss your next step',
      closingText: 'Whether you are exploring options or already have a defined need, a short email is enough to start.',
      closingCta: 'Contact me',
    },
    footer: { rights: 'All rights reserved', built: 'Built with Astro' },
  },
};
