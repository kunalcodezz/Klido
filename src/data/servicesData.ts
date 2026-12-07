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
    cardClassName: 'bg-[#EEF3FF] border-[#D4E1FF]',
    numberClassName: 'text-[#123FFF]',
    categoryClassName: 'text-[#3A529B]',
    titleClassName: 'text-[#0D1126]',
    descriptionClassName: 'text-[#3E4968]',
    iconBoxClassName: 'bg-white border border-[#D4E1FF]',
    iconClassName: 'text-[#123FFF]',
    accentBarClassName: 'bg-[#123FFF]',
  },
  {
    id: 'social-media-marketing',
    number: '002',
    category: 'Brand Presence',
    title: 'Social Media Marketing',
    description:
      'Build a recognizable brand through strategic content, consistent storytelling, and audience-focused social media management.',
    icon: Share2,
    cardClassName: 'bg-[#FAFBFD] border-[#E5E9F2]',
    numberClassName: 'text-[#0D1126]',
    categoryClassName: 'text-[#6B7388]',
    titleClassName: 'text-[#0D1126]',
    descriptionClassName: 'text-[#4A5268]',
    iconBoxClassName: 'bg-white border border-[#E5E9F2]',
    iconClassName: 'text-[#0D1126]',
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
    cardClassName: 'bg-[#0D1126] border-[#1F274B]',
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
    cardClassName: 'bg-[#F5FBE6] border-[#DCECB2]',
    numberClassName: 'text-[#4E6B00]',
    categoryClassName: 'text-[#5C7221]',
    titleClassName: 'text-[#0D1126]',
    descriptionClassName: 'text-[#3F4A2B]',
    iconBoxClassName: 'bg-white border border-[#DCECB2]',
    iconClassName: 'text-[#0D1126]',
    accentBarClassName: 'bg-[#9ED600]',
  },
  {
    id: 'websites-for-businesses',
    number: '005',
    category: 'Web Systems',
    title: 'Websites for Businesses',
    description:
      'High-performance, conversion-focused websites that establish credibility and turn visitors into customers.',
    icon: Monitor,
    cardClassName: 'bg-[#123FFF] border-[#0E33D1]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#CBD8FF]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#DCE5FF]',
    iconBoxClassName: 'bg-[#0D32D1] border border-[#2E57FF]',
    iconClassName: 'text-white',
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
    cardClassName: 'bg-[#F3F6FB] border-[#DCE3F0]',
    numberClassName: 'text-[#123FFF]',
    categoryClassName: 'text-[#6B7388]',
    titleClassName: 'text-[#0D1126]',
    descriptionClassName: 'text-[#4A5268]',
    iconBoxClassName: 'bg-white border border-[#DCE3F0]',
    iconClassName: 'text-[#123FFF]',
    accentBarClassName: 'bg-[#123FFF]',
  },
  {
    id: 'automated-workflows',
    number: '007',
    category: 'Process Automation',
    title: 'Automated Workflows',
    description:
      'Eliminate repetitive manual tasks with intelligent workflows that connect your tools and improve productivity.',
    icon: Zap,
    cardClassName: 'bg-white border-[#CFD6E6]',
    numberClassName: 'text-[#123FFF]',
    categoryClassName: 'text-[#6B7388]',
    titleClassName: 'text-[#0D1126]',
    descriptionClassName: 'text-[#4A5268]',
    iconBoxClassName: 'bg-[#F7F9FE] border border-[#E5E9F2]',
    iconClassName: 'text-[#123FFF]',
    accentBarClassName: 'bg-[#123FFF]',
  },
  {
    id: 'ai-automations',
    number: '008',
    category: 'Intelligent Systems',
    title: 'AI Automations',
    description:
      'Leverage AI-powered systems to automate business tasks, improve decision-making, and unlock new growth opportunities.',
    icon: BrainCircuit,
    cardClassName: 'bg-[#141B38] border-[#25315E]',
    numberClassName: 'text-[#C2F81A]',
    categoryClassName: 'text-[#9CA8CC]',
    titleClassName: 'text-white',
    descriptionClassName: 'text-[#C8D0E6]',
    iconBoxClassName: 'bg-[#1D274E] border border-[#2F3E75]',
    iconClassName: 'text-[#C2F81A]',
    accentBarClassName: 'bg-[#C2F81A]',
  },
];
