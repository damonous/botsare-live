import {
  Headphones,
  ShoppingCart,
  Landmark,
  Heart,
  Plane,
  Home,
  Package,
  GraduationCap,
  Smartphone,
  Briefcase,
  Users,
  Shield,
  Megaphone,
  PenTool,
  Settings,
  Wrench,
  Star,
  Bot,
  LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  'Customer Support': Headphones,
  'E-commerce & Retail': ShoppingCart,
  'Banking & Finance': Landmark,
  'Healthcare': Heart,
  'Travel & Hospitality': Plane,
  'Real Estate': Home,
  'Logistics & Delivery': Package,
  'Education': GraduationCap,
  'Telecom': Smartphone,
  'Sales': Briefcase,
  'HR & Recruiting': Users,
  'Security & Compliance': Shield,
  'Marketing': Megaphone,
  'Content Generation': PenTool,
  'Technical & Dev Tools': Settings,
  'Troubleshooting': Wrench,
  'Customer Success': Star,
  'General': Bot,
  // Also support icon name strings
  'Headphones': Headphones,
  'ShoppingCart': ShoppingCart,
  'Landmark': Landmark,
  'Heart': Heart,
  'Plane': Plane,
  'Home': Home,
  'Package': Package,
  'GraduationCap': GraduationCap,
  'Smartphone': Smartphone,
  'Briefcase': Briefcase,
  'Users': Users,
  'Shield': Shield,
  'Megaphone': Megaphone,
  'PenTool': PenTool,
  'Settings': Settings,
  'Wrench': Wrench,
  'Star': Star,
  'Bot': Bot,
};

interface CategoryIconProps {
  category: string;
  className?: string;
}

export function CategoryIcon({ category, className }: CategoryIconProps) {
  const Icon = iconMap[category] || Bot;
  return <Icon className={cn('w-5 h-5', className)} />;
}
