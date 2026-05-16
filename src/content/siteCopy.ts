export type Locale = 'nl' | 'en';

export const defaultLocale: Locale = 'nl';
export const supportedLocales: Locale[] = ['nl', 'en'];
export const localeCookieName = 'locale';

export interface SiteCopy {
  nav: {
    home: string;
    about: string;
    ai: string;
    projects: string;
    blog: string;
    cv: string;
    contact: string;
    admin: string;
    adminDashboard: string;
    login: string;
    loginWithGithub: string;
    logout: string;
    signOutTitle: string;
    theme: string;
    themeToLight: string;
    themeToDark: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  footer: {
    summary: string;
    rights: string;
  };
  hero: {
    availability: string;
    intro: string;
    role: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    featureLabels: [string, string, string];
    featureDescriptions: [string, string, string];
  };
  about: {
    title: string;
    paragraphs: [string, string, string];
    experienceTitle: string;
    skillsTitle: string;
    categoryTitles: {
      frontend: string;
      backend: string;
      'ai-iot': string;
      tools: string;
    };
    statLabels: [string, string, string, string];
  };
  aiSection: {
    startLabel: string;
    startDescription: string;
  };
  projects: {
    title: string;
    description: string;
    allLabel: string;
  };
  latestPosts: {
    title: string;
    allArticles: string;
    allArticlesMobile: string;
  };
  contact: {
    title: string;
    intro: string;
    sideTitle: string;
    sideDescription: string;
    architectureLabel: string;
    architectureDescription: string;
    locationTitle: string;
    locationDescription: string;
    remote: string;
    responseTime: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    nameError: string;
    emailError: string;
    subjectError: string;
    messageError: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  blog: {
    badge: string;
    intro: string;
    featured: string;
    readArticle: string;
    readMore: string;
    allArticles: string;
    allLabel: string;
    noArticles: string;
    articleCount: string;
    minutesRead: string;
    backToBlog: string;
    footerPrompt: string;
    footerCta: string;
  };
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    submit: string;
    captcha: string;
    thanks: string;
    genericError: string;
    networkError: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
}

export const siteCopy: Record<Locale, SiteCopy> = {
  nl: {
    nav: {
      home: 'Home',
      about: 'Over',
      ai: 'AI',
      projects: 'Projecten',
      blog: 'Blog',
      cv: 'CV',
      contact: 'Contact',
      admin: 'Admin',
      adminDashboard: 'Admin Dashboard',
      login: 'Login',
      loginWithGithub: 'Login met GitHub',
      logout: 'Logout',
      signOutTitle: 'Uitloggen',
      theme: 'Thema',
      themeToLight: 'Schakel naar licht thema',
      themeToDark: 'Schakel naar donker thema',
      openMenu: 'Open menu',
      closeMenu: 'Sluit menu',
      language: 'Taal',
    },
    footer: {
      summary:
        'Product Engineer. Bouw duurzame software aan de snijvlak van AI, IoT en full-stack systemen. Gebaseerd in België.',
      rights: 'Alle rechten voorbehouden.',
    },
    hero: {
      availability: 'Beschikbaar voor nieuwe projecten',
      intro: 'Hallo, ik ben',
      role: 'AI Builder · Product Engineer · Full-Stack',
      description:
        'Menselijk van nature. AI als keuze. Ik bouw intelligente systemen op het snijvlak van AI, IoT en full-stack development — voor Belgische KMO\'s en internationaal.',
      primaryCta: 'Bekijk Projecten',
      secondaryCta: 'Neem contact op',
      featureLabels: ['Build', 'Test', 'Improve'],
      featureDescriptions: [
        'Production-ready code met een sterke architecturale basis en testcoverage.',
        'Geautomatiseerde kwaliteitscontrole en AI-gedreven testing workflows.',
        'Schaalbare systemen die betrouwbaar werken, goed onderhouden en continu verbeterd worden.',
      ],
    },
    about: {
      title: 'Over mij',
      paragraphs: [
        'Ik ben een Product Engineer met roots in Elektronica en ICT. Ik bouw systemen aan de snijvlak van hardware en software — van lokale AI-agents tot realtime IoT-pipelines tot full-stack webplatformen.',
        'Mijn filosofie: technische kwaliteit en praktische bruikbaarheid gaan samen. Elke architectuurbeslissing draag ik uit met begrip van constraints, trade-offs en onderhoudsbaarheid.',
        'Vandaag focus ik op AI-orchestratie, schaalbare architectuur, en consultancy voor teams die technologie slimmer willen inzetten.',
      ],
      experienceTitle: 'Ervaring',
      skillsTitle: 'Technische expertise',
      categoryTitles: {
        frontend: 'Frontend',
        backend: 'Backend',
        'ai-iot': 'AI & IoT',
        tools: 'Tools & DevOps',
      },
      statLabels: ['Jaar actief', 'Projecten gelverd', 'Tech stack items', 'Passie'],
    },
    aiSection: {
      startLabel: 'Startpunt',
      startDescription:
        'Begrijp eerst het verschil tussen een model, een workflow en een agent. Dan wordt AI veel sneller praktisch toepasbaar.',
    },
    projects: {
      title: 'Uitgelichte projecten',
      description:
        'Een selectie van recent werk, van AI-platformen en IoT-oplossingen tot full-stack applicaties en architectuurgerichte builds.',
      allLabel: 'Alles',
    },
    latestPosts: {
      title: 'Laatste artikels',
      allArticles: 'Alle artikels',
      allArticlesMobile: 'Alle artikels bekijken',
    },
    contact: {
      title: 'Neem contact op',
      intro:
        'Heb je een project, een vraag of wil je samenwerken? Stuur me een bericht — ik antwoord meestal binnen 24 uur.',
      sideTitle: 'Laten we samenwerken',
      sideDescription:
        'Of het nu een concrete klus, een strategisch consult of een verkenning is: mijn inbox staat open.',
      architectureLabel: 'Architectuur & Strategy',
      architectureDescription:
        'Van AI-systemen tot full-stack platforms: ik bouw duurzame, schaalbare architectuur met duidelijke technische grondslag.',
      locationTitle: 'Locatie',
      locationDescription:
        'Gebaseerd in België. Voor remote werk geen restricties.',
      remote: 'België — Remote internationaal',
      responseTime: 'Antwoord meestal binnen 24 uur',
      name: 'Naam',
      email: 'E-mail',
      subject: 'Onderwerp',
      message: 'Bericht',
      nameError: 'Naam moet minstens 2 tekens bevatten.',
      emailError: 'Geef een geldig e-mailadres op.',
      subjectError: 'Onderwerp moet minstens 5 tekens bevatten.',
      messageError: 'Bericht moet minstens 10 tekens bevatten.',
      namePlaceholder: 'Jouw naam',
      emailPlaceholder: 'jouw@email.com',
      subjectPlaceholder: 'Waarover gaat dit?',
      messagePlaceholder: 'Vertel wat meer over je project of vraag...',
      send: 'Verstuur bericht',
      sending: 'Versturen...',
      success: 'Je bericht werd succesvol verzonden.',
      error: 'Er liep iets mis. Probeer later opnieuw.',
    },
    blog: {
      badge: 'Kennis & inzichten',
      intro:
        'Praktijkkennis over AI-agents, IoT-pipelines, full-stack architectuur en software-engineering — vanuit projecten die ik echt gebouwd heb.',
      featured: 'Uitgelicht',
      readArticle: 'Lees artikel',
      readMore: 'Lees meer',
      allArticles: 'Alle artikels',
      allLabel: 'Alles',
      noArticles: 'Geen artikels gevonden voor deze tag.',
      articleCount: 'artikels',
      minutesRead: 'minuten lezen',
      backToBlog: 'Alle artikels',
      footerPrompt: 'Vragen of wil je meer weten over dit onderwerp?',
      footerCta: 'Neem contact op',
    },
    newsletter: {
      title: 'Blijf op de hoogte',
      description:
        'Praktische inzichten over AI-systemen, IoT-architectuur en full-stack engineering — direct in je inbox.',
      placeholder: 'jouw@email.com',
      submit: 'Inschrijven',
      captcha: 'CAPTCHA niet voltooid. Probeer opnieuw.',
      thanks: 'Bedankt! Check je inbox.',
      genericError: 'Er ging iets mis. Probeer later opnieuw.',
      networkError: 'Verbindingsfout. Probeer later opnieuw.',
    },
    testimonials: {
      title: 'Wat klanten zeggen',
      subtitle: 'Eerlijke feedback van mensen waarmee ik samengewerkt heb.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      ai: 'AI',
      projects: 'Projects',
      blog: 'Blog',
      cv: 'CV',
      contact: 'Contact',
      admin: 'Admin',
      adminDashboard: 'Admin Dashboard',
      login: 'Login',
      loginWithGithub: 'Login with GitHub',
      logout: 'Logout',
      signOutTitle: 'Sign Out',
      theme: 'Theme',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Language',
    },
    footer: {
      summary:
        'Product Engineer. Build sustainable software at the intersection of AI, IoT, and full-stack systems. Based in Belgium.',
      rights: 'All rights reserved.',
    },
    hero: {
      availability: 'Available for new projects',
      intro: 'Hi, I am',
      role: 'AI Builder · Product Engineer · Full-Stack',
      description:
        'Human by nature. AI by choice. I build intelligent systems at the intersection of AI, IoT, and full-stack development — for Belgian SMEs and beyond.',
      primaryCta: 'View Projects',
      secondaryCta: 'Get in touch',
      featureLabels: ['Build', 'Test', 'Improve'],
      featureDescriptions: [
        'Production-ready code with a solid architectural foundation and test coverage.',
        'Automated quality control and AI-driven testing workflows.',
        'Scalable systems that run reliably, are well maintained, and continuously improved.',
      ],
    },
    about: {
      title: 'About Me',
      paragraphs: [
        'I am a Product Engineer with roots in Electronics and ICT. I build systems at the intersection of hardware and software — from local AI agents to real-time IoT pipelines to full-stack web platforms.',
        'My philosophy: technical quality and practical usability go hand in hand. Every architecture decision I make considers constraints, trade-offs, and long-term maintainability.',
        'Today I focus on AI orchestration, scalable architecture, and consulting for teams that want to apply technology more intelligently.',
      ],
      experienceTitle: 'Experience',
      skillsTitle: 'Technical Expertise',
      categoryTitles: {
        frontend: 'Frontend',
        backend: 'Backend',
        'ai-iot': 'AI & IoT',
        tools: 'Tools & DevOps',
      },
      statLabels: ['Years Active', 'Projects Delivered', 'Tech Stack Items', 'Passion'],
    },
    aiSection: {
      startLabel: 'Starting point',
      startDescription:
        'First understand the difference between a model, a workflow, and an agent. That makes AI much easier to apply in practice.',
    },
    projects: {
      title: 'Featured Projects',
      description:
        'A selection of recent work, ranging from AI platforms and IoT solutions to full-stack applications and architecture-driven builds.',
      allLabel: 'All',
    },
    latestPosts: {
      title: 'Latest Articles',
      allArticles: 'All articles',
      allArticlesMobile: 'View all articles',
    },
    contact: {
      title: 'Get In Touch',
      intro:
        'Have a project, a question, or want to collaborate? Send me a message — I usually respond within 24 hours.',
      sideTitle: 'Let’s work together',
      sideDescription:
        'Whether it is a concrete engagement, strategic consulting, or just exploring ideas: my inbox is open.',
      architectureLabel: 'Architecture & Strategy',
      architectureDescription:
        'From AI systems to full-stack platforms: I build sustainable, scalable architecture with a clear technical foundation.',
      locationTitle: 'Location',
      locationDescription:
        'Based in Belgium. No restrictions on remote work.',
      remote: 'Belgium — Remote internationally',
      responseTime: 'Usually respond within 24h',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      nameError: 'Name must be at least 2 characters.',
      emailError: 'Please enter a valid email address.',
      subjectError: 'Subject must be at least 5 characters.',
      messageError: 'Message must be at least 10 characters.',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'your@email.com',
      subjectPlaceholder: 'What is this about?',
      messagePlaceholder: 'Tell me more about your project or question...',
      send: 'Send message',
      sending: 'Sending...',
      success: 'Your message has been sent successfully.',
      error: 'Something went wrong. Please try again later.',
    },
    blog: {
      badge: 'Knowledge & insights',
      intro:
        'Practical insights on AI agents, IoT pipelines, full-stack architecture, and software engineering — drawn from projects I have actually built.',
      featured: 'Featured',
      readArticle: 'Read article',
      readMore: 'Read more',
      allArticles: 'All articles',
      allLabel: 'All',
      noArticles: 'No articles found for this tag.',
      articleCount: 'articles',
      minutesRead: 'min read',
      backToBlog: 'All articles',
      footerPrompt: 'Questions or want to know more about this topic?',
      footerCta: 'Get in touch',
    },
    newsletter: {
      title: 'Stay up to date',
      description:
        'Practical insights on AI systems, IoT architecture, and full-stack engineering — directly to your inbox.',
      placeholder: 'your@email.com',
      submit: 'Subscribe',
      captcha: 'CAPTCHA not completed. Please try again.',
      thanks: 'Thank you! Check your inbox.',
      genericError: 'Something went wrong. Please try again later.',
      networkError: 'Connection error. Please try again later.',
    },
    testimonials: {
      title: 'What clients say',
      subtitle: 'Honest feedback from people I have worked with.',
    },
  },
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'nl' || value === 'en';
}

export function getSiteCopy(locale: Locale): SiteCopy {
  return siteCopy[locale];
}