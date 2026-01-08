
export enum AppTab {
  HOME = 'home',
  PHOTO_EDITING = 'photo-editing',
  VIDEO_EDITING = 'video-editing',
  THUMBNAIL_DESIGN = 'thumbnail-design',
  STORYTELLING = 'storytelling',
  DIGITAL_PRODUCTS = 'digital-products',
  AI_PROMPTING = 'ai-prompting',
  AI_PRODUCTIVITY = 'ai-productivity',
  WEDDING_DESIGN = 'wedding-design'
}

export type Language = 'en' | 'hi';

export interface SkillCardProps {
  id: AppTab;
  title: string;
  hindiTitle: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  onClick: (id: AppTab) => void;
}
