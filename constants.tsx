
import React from 'react';
import { translations } from './translations';
import { 
  Facebook, 
  Youtube, 
  Instagram, 
  Music2, 
  Video, 
  Image as ImageIcon, 
  Type as TextIcon 
} from 'lucide-react';

export const PLATFORMS = ['Facebook', 'YouTube', 'TikTok', 'Instagram'] as const;
export const POST_TYPES = ['Video', 'Image', 'Text'] as const;

export const PLATFORM_LABELS: Record<string, string> = {
  'Facebook': translations.facebook,
  'YouTube': translations.youtube,
  'TikTok': translations.tiktok,
  'Instagram': translations.instagram
};

export const TYPE_LABELS: Record<string, string> = {
  'Video': translations.video,
  'Image': translations.image,
  'Text': translations.text
};

// Fixed: Added size prop to the type definition and passed it to the underlying icons
export const PlatformIcon = ({ platform, className, size }: { platform: string, className?: string, size?: number }) => {
  switch (platform) {
    case 'Facebook': return <Facebook className={className} size={size} />;
    case 'YouTube': return <Youtube className={className} size={size} />;
    case 'TikTok': return <Music2 className={className} size={size} />;
    case 'Instagram': return <Instagram className={className} size={size} />;
    default: return <Facebook className={className} size={size} />;
  }
};

// Fixed: Added size prop to the type definition and passed it to the underlying icons
export const TypeIcon = ({ type, className, size }: { type: string, className?: string, size?: number }) => {
  switch (type) {
    case 'Video': return <Video className={className} size={size} />;
    case 'Image': return <ImageIcon className={className} size={size} />;
    case 'Text': return <TextIcon className={className} size={size} />;
    default: return <TextIcon className={className} size={size} />;
  }
};