import { Link } from 'react-router-dom';
import { Category, getCategoryBots } from '@/data/botCatalog';
import { CategoryIcon } from './CategoryIcon';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

const categoryBgColors: Record<string, string> = {
  'Customer Support': 'bg-blue-50 hover:bg-blue-100',
  'E-commerce & Retail': 'bg-green-50 hover:bg-green-100',
  'Banking & Finance': 'bg-yellow-50 hover:bg-yellow-100',
  'Healthcare': 'bg-red-50 hover:bg-red-100',
  'Travel & Hospitality': 'bg-purple-50 hover:bg-purple-100',
  'Real Estate': 'bg-orange-50 hover:bg-orange-100',
  'Logistics & Delivery': 'bg-teal-50 hover:bg-teal-100',
  'Education': 'bg-indigo-50 hover:bg-indigo-100',
  'Telecom': 'bg-cyan-50 hover:bg-cyan-100',
  'Sales': 'bg-emerald-50 hover:bg-emerald-100',
  'HR & Recruiting': 'bg-pink-50 hover:bg-pink-100',
  'Security & Compliance': 'bg-slate-50 hover:bg-slate-100',
  'Marketing': 'bg-fuchsia-50 hover:bg-fuchsia-100',
  'Content Generation': 'bg-violet-50 hover:bg-violet-100',
  'Technical & Dev Tools': 'bg-gray-50 hover:bg-gray-100',
  'Troubleshooting': 'bg-amber-50 hover:bg-amber-100',
  'Customer Success': 'bg-lime-50 hover:bg-lime-100',
  'General': 'bg-neutral-50 hover:bg-neutral-100',
};

const categoryIconColors: Record<string, string> = {
  'Customer Support': 'text-blue-600',
  'E-commerce & Retail': 'text-green-600',
  'Banking & Finance': 'text-yellow-600',
  'Healthcare': 'text-red-600',
  'Travel & Hospitality': 'text-purple-600',
  'Real Estate': 'text-orange-600',
  'Logistics & Delivery': 'text-teal-600',
  'Education': 'text-indigo-600',
  'Telecom': 'text-cyan-600',
  'Sales': 'text-emerald-600',
  'HR & Recruiting': 'text-pink-600',
  'Security & Compliance': 'text-slate-600',
  'Marketing': 'text-fuchsia-600',
  'Content Generation': 'text-violet-600',
  'Technical & Dev Tools': 'text-gray-600',
  'Troubleshooting': 'text-amber-600',
  'Customer Success': 'text-lime-600',
  'General': 'text-neutral-600',
};

export function CategoryCard({ category }: CategoryCardProps) {
  const botCount = getCategoryBots(category.name).length;
  const bgColor = categoryBgColors[category.name] || categoryBgColors['General'];
  const iconColor = categoryIconColors[category.name] || categoryIconColors['General'];

  return (
    <Link
      to={`/industry/${category.slug}`}
      className={`block p-6 rounded-xl transition-all group ${bgColor}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 rounded-lg bg-white shadow-sm ${iconColor}`}>
          <CategoryIcon category={category.name} className="w-6 h-6" />
        </div>
        <span className="text-sm font-medium text-gray-500">
          {botCount} bot{botCount !== 1 ? 's' : ''}
        </span>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
        {category.name}
      </h3>

      <p className="text-sm text-gray-600 line-clamp-2 mb-4">
        {category.description}
      </p>

      <div className="flex items-center text-sm font-medium text-primary-600">
        Explore bots
        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
