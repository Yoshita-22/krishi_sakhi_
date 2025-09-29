export type Page = 'dashboard' | 'chat' | 'community' | 'knowledge' | 'profile' | 'activity' | 'market';
export type Language = 'en' | 'ml';

export interface FarmerProfile {
  name: string;
  location: string;
  landSize: number;
  crops: string[];
  soilType: string;
  irrigation: string;
}

export type ActivityType = 'Sowing' | 'Irrigation' | 'Fertilizer' | 'Pest Control' | 'Harvest' | 'Other' | 'AI Log';

export interface ActivityLog {
  id: number;
  date: string;
  description: string;
  type: ActivityType;
}

export interface CommunityPost {
  id: number;
  author: string;
  location: string;
  text: string;
  image?: string;
}

export interface Translation {
  [key: string]: string;
}

export interface Translations {
  en: Translation;
  ml: Translation;
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export interface Weather {
    temp: number;
    description: string;
    icon: string;
}

export type PriceTrend = 'stable' | 'increasing' | 'decreasing';

export type Crop = 'Rice' | 'Coconut' | 'Pepper' | 'Cardamom' | 'Ginger';

export interface MarketPrice {
  id: number;
  crop: Crop;
  market: string;
  price: number; // per quintal
  trend: PriceTrend;
  sellerName: string;
  sellerContact: string;
}

export interface CalendarActivity {
    month: { en: string; ml: string };
    activities: { en: string[]; ml: string[] };
}

export type CropCalendar = Record<Crop, CalendarActivity[]>;


export interface PestAlert {
    name: { en: string; ml: string };
    description: { en: string; ml: string };
    icon: string;
    crops: Crop[];
    activeMonths: number[]; // 1 for Jan, 2 for Feb, etc.
}
