export const SITE = {
  name: 'MN Online Coach',
  shortName: 'MNONLINE',
  url: 'https://www.mnonlinecoach.com',
  description: 'Online fitness coach for working men who keep starting and stopping. Sustainable fat loss, daily WhatsApp accountability, real habits — capped at 30 active clients. Built by Maciej, Sheffield.',
  tagline: 'Sustainable habits. Daily accountability. Real results.',
  founder: {
    name: 'Maciej Nowicki',
    firstName: 'Maciej',
    role: 'Online Fitness Coach',
    location: 'Sheffield, UK',
    image: '/images/maciej-portrait.jpg',
    bio: 'Boxing-trained online fitness coach helping working men cut fat, build strength, and lock in sustainable habits. No motivation hype — just discipline, structure, daily accountability, and weekly progress.',
    knowsAbout: [
      'Online fitness coaching',
      'Sustainable weight loss',
      'Habit-based coaching',
      'Accountability coaching',
      'Fat loss coaching',
      'Body recomposition',
      'Strength training',
      'Nutrition coaching',
    ],
  },
  contact: {
    email: 'hello@mnonlinecoach.com',
    telephone: '+44',
    whatsappCommunity: 'https://chat.whatsapp.com/INVITE_LINK_HERE',
    booking: 'https://tidycal.com/maciejnawrocki/free-consultation',
  },
  location: {
    city: 'Sheffield',
    region: 'South Yorkshire',
    country: 'United Kingdom',
    countryCode: 'GB',
    postcode: 'S1',
    lat: 53.3811,
    lng: -1.4701,
  },
  socials: {
    instagram: 'https://www.instagram.com/mnonlinecoach',
    facebook: 'https://www.facebook.com/mnonlinecoach',
    youtube: 'https://www.youtube.com/@mnonlinecoach',
    tiktok: 'https://www.tiktok.com/@mnonlinecoach',
  },
  tdee: {
    // The TDEE calculator is a fully separate app on its own subdomain with its
    // own lead capture. This site only links out to it.
    url: 'https://tdee.mnonlinecoach.com',
  },
  // Backend (CRM / mailing list) is intentionally NOT wired up yet — this is a
  // frontend build for Maciej to review. When approved, set GHL_WEBHOOK_URL (or
  // any other provider) as a Vercel env var and the form endpoints pick it up.
  // No webhook URL is committed to the repo.
  defaultOgImage: '/images/og/default.jpg',
  // Public-facing positioning for AI Overview citation + structured fact blocks
  positioning: {
    headline: 'Online fitness coach for working men',
    usp: 'Boxing-trained online fitness coach. Daily WhatsApp accountability, sustainable habits, capped at 30 active clients.',
    pricing: {
      challenge: { label: '£197 one-time', value: 197, period: 'one-time', service: '28-Day Challenge' },
      oneToOne: { label: 'From £197/month', value: 197, period: 'month', service: '1-to-1 Coaching' },
      community: { label: 'Free', value: 0, period: 'free', service: 'WhatsApp Community' },
    },
    format: 'Fully online · WhatsApp daily check-ins · Weekly video review · UK-based coach',
  },
} as const;

export const NAV_PRIMARY = [
  { label: 'Coaching', href: '/coaching' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resources', href: '/resources' },
  { label: 'Glossary', href: '/fitness-glossary' },
  { label: 'About', href: '/about' },
] as const;

export const NAV_FOOTER = {
  coaching: [
    { label: '28-Day Challenge', href: '/coaching/28-day-challenge' },
    { label: '1-to-1 Coaching', href: '/coaching/1-to-1-coaching' },
    { label: 'Free Community', href: '/community' },
    { label: 'Book a Call', href: 'https://tidycal.com/maciejnawrocki/free-consultation', external: true },
  ],
  resources: [
    { label: 'Blog', href: '/blog' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Calculators', href: '/calculators' },
    { label: 'Free Guides', href: '/resources' },
    { label: 'FAQ', href: '/faq' },
  ],
  locations: [
    { label: 'Online Fitness Coach UK', href: '/online-fitness-coach-uk' },
    { label: 'Online Weight Loss Coach', href: '/online-weight-loss-coach' },
    { label: 'Online Fitness Coach Sheffield', href: '/online-fitness-coach-sheffield' },
    { label: 'Online Coach for Men', href: '/online-coach-for-men' },
  ],
  legal: [
    { label: 'About Maciej', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
};
