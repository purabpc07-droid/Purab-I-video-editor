export type PortfolioCategory =
  | 'All'
  | 'REAL ESTATE EDITS'
  | '3D & MOTION GRAPHICS'
  | 'CINEMATIC STORY EDITS'
  | 'AI-GENERATED EDITS'
  | 'PRESENTER-LED & INTERVIEW CONTENT'
  | 'MUSIC & TRANSITION EDITS'
  | 'PRODUCT EDITS';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  categoryLabel: string;
  thumbnail: string;
  /**
   * Optional direct video URL (.mp4 / .webm) or YouTube/Vimeo URL.
   * When left empty, the modal displays the high-resolution showcase frame
   * and clearly notes that this sample slot is ready for an uploaded video.
   */
  videoUrl: string;
  summary: string;
  deliverables: string;
  isSamplePlaceholder: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'film' | 'sparkles' | 'palette' | 'smartphone';
  projectTypeOption: string;
}

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  icon: 'scissors' | 'layers' | 'sliders' | 'clapperboard';
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialSlot {
  id: string;
  initials: string;
  label: string;
  category: string;
  placeholderNote: string;
  isPlaceholder: boolean;
  /** Replace these fields when verified client feedback is supplied. */
  quote?: string;
  clientName?: string;
  clientRole?: string;
  avatarUrl?: string;
  avatarFit?: 'cover' | 'contain';
}

export const SITE_CONFIG = {
  brandName: 'PURAB',
  displayFirstName: 'Purab',
  roleTitle: 'Video Editor & Visual Storyteller',
  shortRole: 'Video Editor',
  heroLabel: 'Video Editor & Creative',
  mainTagline: 'Turning Ideas into Impactful Videos.',
  supportingTagline: 'Crafting Stories. Creating Visual Impact.',
  heroIntro:
    "I'm a professional video editor passionate about transforming raw footage into engaging visual stories. I combine creative storytelling, precision editing and cinematic aesthetics to create impactful content.",
  aboutHeading: 'A Passionate Video Editor',
  aboutDescription:
    "I'm a dedicated video editing professional who believes every video has a story worth telling. My approach combines creative vision, technical precision and attention to detail to transform ordinary footage into engaging visual experiences.",
  aboutExpandedPoints: [
    {
      title: 'Story-First Pacing',
      detail: 'Every cut, pause, and rhythm shift is placed to keep viewers engaged from the opening frame to the final beat.',
    },
    {
      title: 'Clean Technical Finish',
      detail: 'Balanced audio transitions, crisp motion timing, and consistent visual tone ready for modern digital platforms.',
    },
    {
      title: 'Collaborative Revisions',
      detail: 'Clear communication at every milestone so the final edit aligns closely with your brand direction and vision.',
    },
  ],
  assets: {
    portrait: 'https://i.ibb.co/Kp787q0q/b11d25f1-611b-44b3-a239-483d21c5aa0e.png',
    portraitFallback: './assets/aistudio/b11d25f1-611b-44b3-a239-483d21c5aa0e_77ee51e5.png',
    aboutWorkstation: './src/assets/images/about_editor_workstation_1798196506406.jpg',
  },
  contact: {
    name: 'Purab',
    phoneDisplay: '+91 8448614505',
    phoneHref: 'tel:+918448614505',
    email: 'purab.bagele07@gmail.com',
    emailHref: 'mailto:purab.bagele07@gmail.com',
    whatsappBase: 'https://wa.me/918448614505',
    whatsappMessage:
      "Hi Purab! I'm interested in your video editing services. I'd like to discuss a project with you.",
    /**
     * Leave empty until actual social profile URLs are supplied.
     */
    instagramUrl: '',
    youtubeUrl: '',
  },
};

export const SKILLS: SkillItem[] = [
  {
    id: 'creative-editing',
    title: 'Creative Editing',
    description: 'Sharp pacing, seamless cuts, and narrative rhythm.',
    icon: 'scissors',
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description: 'Kinetic titles, clean transitions, and visual polish.',
    icon: 'layers',
  },
  {
    id: 'color-grading',
    title: 'Color Grading',
    description: 'Balanced exposure, mood, and cinematic tone.',
    icon: 'sliders',
  },
  {
    id: 'cinematic-storytelling',
    title: 'Cinematic Storytelling',
    description: 'Emotion-driven visual flow built for attention.',
    icon: 'clapperboard',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    description:
      'Professional editing for Instagram reels, YouTube videos, promotional videos and digital content.',
    icon: 'film',
    projectTypeOption: 'Video Editing',
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description:
      'Animated typography, titles, transitions and creative visual effects.',
    icon: 'sparkles',
    projectTypeOption: 'Motion Graphics',
  },
  {
    id: 'color-grading',
    title: 'Color Grading',
    description:
      'Professional color correction, cinematic grading and visual enhancement.',
    icon: 'palette',
    projectTypeOption: 'Color Grading',
  },
  {
    id: 'social-media-content',
    title: 'Social Media Content',
    description:
      'Engaging short-form content designed for modern digital platforms.',
    icon: 'smartphone',
    projectTypeOption: 'Social Media Content',
  },
];

export const PORTFOLIO_FILTERS: PortfolioCategory[] = [
  'All',
  'REAL ESTATE EDITS',
  '3D & MOTION GRAPHICS',
  'CINEMATIC STORY EDITS',
  'AI-GENERATED EDITS',
  'PRESENTER-LED & INTERVIEW CONTENT',
  'MUSIC & TRANSITION EDITS',
  'PRODUCT EDITS',
];

/**
 * Editable portfolio showcase data.
 * Replace thumbnail paths, titles, and videoUrl entries with your actual projects anytime.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'real-estate-edits-sample',
    title: 'Urban Living: UGF Flat Tour',
    category: 'REAL ESTATE EDITS',
    categoryLabel: 'REAL ESTATE EDITS',
    thumbnail: './src/assets/images/portfolio_property_reel_1798196506443.jpg',
    videoUrl:
      'https://d2b6stxjw39da8.cloudfront.net/80lol%2Ffile%2Ff497125aeb9714cd74f2de028cc117b0_5761b3b1ceb73d2c8944c97468ea201f.mp4?response-content-disposition=inline%3Bfilename%3D%22f497125aeb9714cd74f2de028cc117b0_5761b3b1ceb73d2c8944c97468ea201f.mp4%22%3B&response-content-type=video%2Fmp4&Expires=1798222427&Signature=WzSGpS1CWXy8M3RGl3ynTFiID0bM6W~KstidEFrA0~4boni07pwLMCs3E3fjt3zadl~CQ~PWVuwaZia370OXPA7xIw1stOYGbX1bnKollSbOEihD~tQNLxFXbDtIgRBzk1RIVxSgDOGZB8kNoUlRF2T2WoUr0LBStrOqitTIP1Xfs3395JpFKr8EWsuS88aKjdKszCfkQDV-ErdHXCTQ1LhTWEs-zm3N0LaZsLME3Vbhwb7PX~J3oeza6spI3v07q2GmNsH9~4HhfFhGfTXGisY6xe0~8P56CESrgRm-YbuZuBL~NmrF7D2BkqVwHh71DSuJhkdVaIsQcVktK1XJlA__&Key-Pair-Id=APKAJT5WQLLEOADKLHBQ',
    summary:
      'Editable sample showcase representing architectural and real estate edits — smooth speed ramps, twilight color enhancement, and crisp vertical framing.',
    deliverables: 'Property Reels · Color Grade · Clean Sound Design',
    isSamplePlaceholder: true,
  },
  {
    id: '3d-motion-graphics-sample',
    title: 'EVM to Strong Room: A 3D Story',
    category: '3D & MOTION GRAPHICS',
    categoryLabel: '3D & MOTION GRAPHICS',
    thumbnail: './src/assets/images/portfolio_motion_graphics_1798196506023.jpg',
    videoUrl:
      'https://d2fy7spvltzu3v.cloudfront.net/9swol%2Ffile%2Fd194c9a48fe657e3b21f6e558ed86686_cc02dfeffbf052c653709d19783d1a54.mp4?response-content-disposition=inline%3Bfilename%3D%22d194c9a48fe657e3b21f6e558ed86686_cc02dfeffbf052c653709d19783d1a54.mp4%22%3B&response-content-type=video%2Fmp4&Expires=1798222831&Signature=I65WGzJlpXRESiDlggzSiLBLFqMQIL9sA622~Rpb1E6q~JN1XxP7Fc3xcv3lErVLYLP67iy~nVp17q0cs3PRBbPofjZevqJxTsFHuaEK0i5SzagQp5pU~F8DOh0w9NV09O6zdpnmFGZkNf9WEwot3-~oiTTLXUo2gfSaVExzTE3QCPkWptjPLyVTr2jjos7R9zi94jgn56Z3Yiqlq1gulN1bRv5cguLKD6Iw4zu83KtwvJ3YFz7EvtuAffDPYkQZJZaf6FR-XemZVOo5TCdVQNuladsKhPf1FNJctXVKoh7L0R0wJ7HPjifdEvudi0r9ueDQmraCXhasB7LztJLqaw__&Key-Pair-Id=APKAJT5WQLLEOADKLHBQ',
    summary:
      'Editable sample showcase representing 3D visuals, animated titles, dynamic transitions, and modern brand motion elements crafted for digital platforms.',
    deliverables: '3D Elements · Animated Titles · Transitions',
    isSamplePlaceholder: true,
  },
  {
    id: 'cinematic-story-edits-sample',
    title: 'The Journey: Rango Trolley Film',
    category: 'CINEMATIC STORY EDITS',
    categoryLabel: 'CINEMATIC STORY EDITS',
    thumbnail: './src/assets/images/portfolio_cinematic_edit_1798196507096.jpg',
    videoUrl: 'https://cdn.savedly.net/wqynhhwz',
    summary:
      'Cinematic brand story film edit for Rango Trolley.',
    deliverables: 'Narrative Cut · Film Look · Soundscape',
    isSamplePlaceholder: false,
  },
  {
    id: 'ai-generated-edits-sample',
    title: 'Virtual Presenter: Mobile Cover Wholesale',
    category: 'AI-GENERATED EDITS',
    categoryLabel: 'AI-GENERATED EDITS',
    thumbnail: './src/assets/images/portfolio_ai_generated_edits_1798198753257.jpg',
    videoUrl: 'https://cdn.savedly.net/9xh6hvfh',
    summary:
      'AI-generated virtual presenter video edit for Mobile Cover Wholesale.',
    deliverables: 'Visual Synthesis · Editorial Cut · Finishing Grade',
    isSamplePlaceholder: false,
  },
  {
    id: 'amar-bakery-store-spotlight-video',
    title: 'Amar Bakery: Store Spotlight',
    category: 'PRESENTER-LED & INTERVIEW CONTENT',
    categoryLabel: 'PRESENTER-LED & INTERVIEW CONTENT',
    thumbnail: './src/assets/images/portfolio_presenter_interview_1798198753032.jpg',
    videoUrl: 'https://cdn.savedly.net/8vucrvxv',
    summary:
      'Presenter-led store spotlight video edit showcasing Amar Bakery.',
    deliverables: 'Store Spotlight · Audio Polish · Clean Pacing',
    isSamplePlaceholder: false,
  },
  {
    id: 'market-insight-jio-ipo-video',
    title: 'Market Insight: Jio IPO',
    category: 'PRESENTER-LED & INTERVIEW CONTENT',
    categoryLabel: 'PRESENTER-LED & INTERVIEW CONTENT',
    thumbnail: './src/assets/images/portfolio_presenter_interview_1798198753032.jpg',
    videoUrl: 'https://streamable.com/fyjihq',
    summary:
      'Presenter-led market insight video edit covering the Jio IPO.',
    deliverables: 'Presenter-Led Edit · Audio Polish · Clean Pacing',
    isSamplePlaceholder: false,
  },
  {
    id: 'samsung-s25-offer-campaign-video',
    title: 'Samsung S25 Offer Campaign',
    category: 'PRESENTER-LED & INTERVIEW CONTENT',
    categoryLabel: 'PRESENTER-LED & INTERVIEW CONTENT',
    thumbnail: './src/assets/images/portfolio_presenter_interview_1798198753032.jpg',
    videoUrl: 'https://cdn.savedly.net/kkxh74hf',
    summary:
      'Presenter-led campaign edit for the Samsung S25 offer.',
    deliverables: 'Presenter-Led Edit · Look Polish · Sound Effects',
    isSamplePlaceholder: false,
  },
  {
    id: 'street-food-stories-video',
    title: 'Street Food Stories',
    category: 'PRESENTER-LED & INTERVIEW CONTENT',
    categoryLabel: 'PRESENTER-LED & INTERVIEW CONTENT',
    thumbnail: './src/assets/images/portfolio_presenter_interview_1798198753032.jpg',
    videoUrl: 'https://cdn.savedly.net/cr66h5ww',
    summary:
      'Presenter-led and interview-style visual story highlighting street food.',
    deliverables: 'Story Edit · Audio Polish · Clean Pacing',
    isSamplePlaceholder: false,
  },
  {
    id: 'inside-aahar-expo-video',
    title: 'Inside Aahar Expo',
    category: 'PRESENTER-LED & INTERVIEW CONTENT',
    categoryLabel: 'PRESENTER-LED & INTERVIEW CONTENT',
    thumbnail: './src/assets/images/portfolio_presenter_interview_1798198753032.jpg',
    videoUrl: 'https://cdn.savedly.net/2nmh7tm3',
    summary:
      'Event coverage and presenter-led walkthrough from Inside Aahar Expo.',
    deliverables: 'Event Edit · Audio Polish · Clean Pacing',
    isSamplePlaceholder: false,
  },
  {
    id: 'music-transition-edits-sample',
    title: 'Royal Silver: A Style Edit',
    category: 'MUSIC & TRANSITION EDITS',
    categoryLabel: 'MUSIC & TRANSITION EDITS',
    thumbnail: './src/assets/images/portfolio_music_transition_1798198753822.jpg',
    videoUrl: 'https://cdn.savedly.net/y8rauv47',
    summary:
      'Beat-synced music and transition style edit for Royal Silver.',
    deliverables: 'Beat Sync · Seamless Transitions · FX Polish',
    isSamplePlaceholder: false,
  },
  {
    id: 'colours-of-elegance-video',
    title: 'Colours of Elegance',
    category: 'MUSIC & TRANSITION EDITS',
    categoryLabel: 'MUSIC & TRANSITION EDITS',
    thumbnail: './src/assets/images/portfolio_music_transition_1798198753822.jpg',
    videoUrl: 'https://cdn.savedly.net/wxntm4qc',
    summary:
      'Stylized transition and rhythm edit titled Colours of Elegance.',
    deliverables: 'Beat Sync · Seamless Transitions · Color Polish',
    isSamplePlaceholder: false,
  },
  {
    id: 'amar-bakery-launch-highlights-video',
    title: 'Amar Bakery: Launch Highlights',
    category: 'MUSIC & TRANSITION EDITS',
    categoryLabel: 'MUSIC & TRANSITION EDITS',
    thumbnail: './src/assets/images/portfolio_music_transition_1798198753822.jpg',
    videoUrl: 'https://cdn.savedly.net/59wmttuk',
    summary:
      'Dynamic launch highlight reel for Amar Bakery.',
    deliverables: 'Event Highlights · Rhythm Cuts · FX Polish',
    isSamplePlaceholder: false,
  },
  {
    id: 'rango-backpack-detail-showcase-video',
    title: 'Rango Backpack: Detail Showcase',
    category: 'MUSIC & TRANSITION EDITS',
    categoryLabel: 'MUSIC & TRANSITION EDITS',
    thumbnail: './src/assets/images/portfolio_music_transition_1798198753822.jpg',
    videoUrl: 'https://cdn.savedly.net/wckt8wc4',
    summary:
      'Fast-paced detail showcase edit featuring the Rango Backpack.',
    deliverables: 'Match Cuts · Detail Pacing · Sound FX',
    isSamplePlaceholder: false,
  },
  {
    id: 'product-edits-sample',
    title: 'Wholesale Bag Deals',
    category: 'PRODUCT EDITS',
    categoryLabel: 'PRODUCT EDITS',
    thumbnail: './src/assets/images/portfolio_product_edits_1798198753204.jpg',
    videoUrl: 'https://cdn.savedly.net/jz6sgth5',
    summary:
      'Product showcase edit highlighting Wholesale Bag Deals.',
    deliverables: 'Product Film · Look Polish · Sound Effects',
    isSamplePlaceholder: false,
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: "Understand the client's vision and requirements.",
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Develop the creative direction and storytelling approach.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Transform raw footage into polished visual content.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Review, refine and deliver the final project.',
  },
];

/**
 * Editable testimonial placeholders.
 * No fabricated client identities, ratings, or fake quotes are used.
 * Populate quote, clientName, and clientRole with real verified reviews.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'review-slot-1',
    initials: 'AB',
    label: 'Client Feedback Slot',
    category: 'Food & Brand Edits',
    placeholderNote: '',
    quote:
      "Purab understood our brand's vibe perfectly. The videos he created showcased our food and ambience beautifully. His editing made our content more engaging and gave our business a more professional look. Great creativity and attention to detail!",
    clientName: 'Amar Bakery By Raju',
    clientRole: '@amarbakery.byraju',
    avatarUrl: './assets/aistudio/683728458_18106168598504719_4085343530296914966_n_da907e01.jpg',
    isPlaceholder: false,
  },
  {
    id: 'review-slot-2',
    initials: 'LJ',
    label: 'Client Feedback Slot',
    category: 'Product & Brand Edits',
    placeholderNote: '',
    quote:
      'Working with Purab was a great experience. He knows how to turn simple product footage into stylish and eye-catching edits. The transitions, music selection and overall presentation were exactly what our brand needed. Highly recommended!',
    clientName: 'Laxmi Jain Gaarments',
    clientRole: '@laxmijaingaarments',
    avatarUrl: './assets/aistudio/728772132_17997482678971237_8655586638219997987_n_758d06d2.jpg',
    avatarFit: 'contain',
    isPlaceholder: false,
  },
  {
    id: 'review-slot-3',
    initials: 'RB',
    label: 'Client Feedback Slot',
    category: 'Product Edits',
    placeholderNote: '',
    quote:
      'Purab did an excellent job showcasing our bags through creative video edits. He highlighted the product details, quality and overall design in a very appealing way. His work helped us present our products more professionally. Looking forward to working together again!',
    clientName: 'Rango Bags',
    clientRole: '@rango.bags',
    avatarUrl: './assets/aistudio/590383723_18067549658624787_3552604976116837695_n_e5be1613.jpg',
    isPlaceholder: false,
  },
];

export interface CategoryDetail {
  slug: string;
  category: Exclude<PortfolioCategory, 'All'>;
  title: string;
  description: string;
  focusAreas: string;
}

export const CATEGORY_DETAILS: CategoryDetail[] = [
  {
    slug: 'real-estate-edits',
    category: 'REAL ESTATE EDITS',
    title: 'Real Estate Edits',
    description:
      'Architectural walkthroughs, luxury property reels, smooth speed ramps, twilight color grading, and crisp pacing designed to highlight space and light.',
    focusAreas: 'Walkthrough Reels · Speed Ramps · Architectural Color Grading',
  },
  {
    slug: '3d-motion-graphics',
    category: '3D & MOTION GRAPHICS',
    title: '3D & Motion Graphics',
    description:
      'Dynamic animated typography, clean 3D accents, brand intros, and seamless transitions crafted to bring clarity and energy to visual stories.',
    focusAreas: 'Animated Titles · 3D Elements · Kinetic Transitions',
  },
  {
    slug: 'cinematic-story-edits',
    category: 'CINEMATIC STORY EDITS',
    title: 'Cinematic Story Edits',
    description:
      'Narrative-driven travel films, visual essays, and moody short-form stories shaped with atmospheric color, thoughtful rhythm, and layered soundscapes.',
    focusAreas: 'Narrative Pacing · Film-Style Grade · Sound Design',
  },
  {
    slug: 'ai-generated-edits',
    category: 'AI-GENERATED EDITS',
    title: 'AI-Generated Edits',
    description:
      'Experimental and concept-driven visual edits blending AI-generated imagery and motion with tight editorial timing, sound design, and cohesive grading.',
    focusAreas: 'Concept Visuals · Editorial Cuts · Finishing Polish',
  },
  {
    slug: 'presenter-led-interview-content',
    category: 'PRESENTER-LED & INTERVIEW CONTENT',
    title: 'Presenter-Led & Interview Content',
    description:
      'Clean multi-cam edits, podcast clips, and founder interviews focused on natural conversation flow, crisp audio cleanup, and subtle retention graphics.',
    focusAreas: 'Multi-Cam Cuts · Audio Cleanup · Captions & Lower Thirds',
  },
  {
    slug: 'music-transition-edits',
    category: 'MUSIC & TRANSITION EDITS',
    title: 'Music & Transition Edits',
    description:
      'High-energy beat-synced sequences, match cuts, stage visuals, and whip-smooth transitions driven by musical rhythm and sharp sound hits.',
    focusAreas: 'Beat Sync · Match Cuts · Rhythm Transitions',
  },
  {
    slug: 'product-edits',
    category: 'PRODUCT EDITS',
    title: 'Product Edits',
    description:
      'Commercial product showcases highlighting texture, form, and motion with controlled lighting polish, macro pacing, and crisp audio effects.',
    focusAreas: 'Product Reveals · Look Polish · Commercial Sound FX',
  },
];

export function categoryToSlug(category: Exclude<PortfolioCategory, 'All'>): string {
  const match = CATEGORY_DETAILS.find((item) => item.category === category);
  return match ? match.slug : category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

export function slugToCategory(slug: string): Exclude<PortfolioCategory, 'All'> | null {
  const normalized = slug.trim().toLowerCase();
  const match = CATEGORY_DETAILS.find((item) => item.slug === normalized);
  return match ? match.category : null;
}

export function buildWhatsappUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.contact.whatsappMessage;
  return `${SITE_CONFIG.contact.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return query ? `${SITE_CONFIG.contact.emailHref}?${query}` : SITE_CONFIG.contact.emailHref;
}

