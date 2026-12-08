import {
  BrainCircuit,
  ContactRound,
  Megaphone,
  Monitor,
  Share2,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export interface KlidoServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  icon: LucideIcon;
  cardClassName: string;
  numberClassName: string;
  categoryClassName: string;
  titleClassName: string;
  descriptionClassName: string;
  iconBoxClassName: string;
  iconClassName: string;
  accentBarClassName: string;
  image?: string;
  imagePositionClassName?: string;
}

export const KLIDO_SERVICES: KlidoServiceItem[] = [
  {
    id: 'meta-ads',
    number: '001',
    category: 'Paid Acquisition',
    title: 'Meta Ads',
    description:
      'Strategic Meta advertising campaigns designed to generate qualified leads, increase conversions, and scale revenue profitably.',
    icon: Megaphone,
    image: '/assets/aistudio/Meta_Ads_Growth_Dashboard_49f69e9b.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#141416] border-[#262830]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA7C7]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C4CCE2]',
    iconBoxClassName: 'bg-[#1C1D22] border border-[#2C2E36]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
  {
    id: 'social-media-marketing',
    number: '002',
    category: 'Brand Presence',
    title: 'Social Media Marketing',
    description:
      'Build a recognizable brand through strategic content, consistent storytelling, and audience-focused social media management.',
    icon: Share2,
    image: '/assets/aistudio/Social_Media_Marketing_Management_595052f9.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#11151B] border-[#262C36]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA7C7]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C4CCE2]',
    iconBoxClassName: 'bg-[#1A2029] border border-[#2A3240]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
  {
    id: 'business-operations',
    number: '003',
    category: 'Operations',
    title: 'Business Operations',
    description:
      'Streamline your business processes, improve operational efficiency, and create systems that help your business run smoothly.',
    icon: Workflow,
    image: '/assets/aistudio/Streamlined_Business_Operations_Dashboard_d4b328ff.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#141416] border-[#262830]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA7C7]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C4CCE2]',
    iconBoxClassName: 'bg-[#171E3E] border border-[#283363]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
  {
    id: 'influencer-marketing',
    number: '004',
    category: 'Creator Partnerships',
    title: 'Influencer Marketing',
    description:
      'Connect your brand with the right creators to build trust, expand reach, and drive meaningful customer engagement.',
    icon: Users,
    image: '/assets/aistudio/Influencer_Marketing_Growth_Dashboard_b48f7ae7.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#141416] border-[#262830]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA7C7]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C4CCE2]',
    iconBoxClassName: 'bg-[#171E3E] border border-[#283363]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
  {
    id: 'websites-for-businesses',
    number: '005',
    category: 'Web Systems',
    title: 'Websites for Businesses',
    description:
      'High-performance, conversion-focused websites that establish credibility and turn visitors into customers.',
    icon: Monitor,
    image: '/assets/aistudio/Dark_Tech_Website_Development_Poster_a8395af8.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#08101C] border-[#1D283A]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA7C7]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C4CCE2]',
    iconBoxClassName: 'bg-[#171E3E] border border-[#283363]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
  {
    id: 'crm-for-businesses',
    number: '006',
    category: 'Pipeline Systems',
    title: 'CRM for Businesses',
    description:
      'Organize customer relationships, manage leads, track sales pipelines, and build a better customer management system.',
    icon: ContactRound,
    image: '/assets/aistudio/Modern_CRM_Development_Dashboard_01f76099.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#11151B] border-[#262C36]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA7C7]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C4CCE2]',
    iconBoxClassName: 'bg-[#1A2029] border border-[#2A3240]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
  {
    id: 'automated-workflows',
    number: '007',
    category: 'Process Automation',
    title: 'Automated Workflows',
    description:
      'Eliminate repetitive manual tasks with intelligent workflows that connect your tools and improve productivity.',
    icon: Zap,
    image: '/assets/aistudio/AI_Workflow_Automation_Poster_2e719f77.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#111418] border-[#262A32]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA7C7]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C4CCE2]',
    iconBoxClassName: 'bg-[#1A1E25] border border-[#2A303A]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
  {
    id: 'ai-automations',
    number: '008',
    category: 'Intelligent Systems',
    title: 'AI Automations',
    description:
      'Leverage AI-powered systems to automate business tasks, improve decision-making, and unlock new growth opportunities.',
    icon: BrainCircuit,
    image: '/assets/aistudio/AI_Automation__Human_and_Robot_Hands__1__30d365ed.png',
    imagePositionClassName: 'object-center',
    cardClassName: 'bg-[#090F18] border-[#1E2A3B]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA8CC]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C8D0E6]',
    iconBoxClassName: 'bg-[#131D2D] border border-[#25354E]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
];
