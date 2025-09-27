export type AnimationStyle = 'highlight' | 'fadeIn' | 'popUp';

export type Post = {
  id: string;
  topic: string;
  platforms: ('facebook' | 'instagram' | 'youtube')[];
  status: 'draft' | 'scheduled' | 'posted';
  scheduledAt: Date | null;
  content: {
    videoScript?: string;
    caption?: string;
    hashtags?: string[];
  };
  video?: {
    previewUrl: string;
  };
  createdAt: Date;
  animationStyle?: AnimationStyle;
  wpm?: number;
};

export type Trend = {
  id: string;
  title: string;
  description: string;
  source: string;
  imageUrl: string;
};

export type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
};
