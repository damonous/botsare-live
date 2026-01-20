import { Link } from 'react-router-dom';
import { Bot } from '@/data/botCatalog';
import { CategoryIcon } from './CategoryIcon';
import { cn } from '@/lib/utils';

interface BotCardProps {
  bot: Bot;
  onTryDemo?: (bot: Bot) => void;
  compact?: boolean;
}

const categoryColors: Record<string, string> = {
  'Customer Support': 'bg-blue-100 text-blue-700',
  'E-commerce & Retail': 'bg-green-100 text-green-700',
  'Banking & Finance': 'bg-yellow-100 text-yellow-700',
  'Healthcare': 'bg-red-100 text-red-700',
  'Travel & Hospitality': 'bg-purple-100 text-purple-700',
  'Real Estate': 'bg-orange-100 text-orange-700',
  'Logistics & Delivery': 'bg-teal-100 text-teal-700',
  'Education': 'bg-indigo-100 text-indigo-700',
  'Telecom': 'bg-cyan-100 text-cyan-700',
  'Sales': 'bg-emerald-100 text-emerald-700',
  'HR & Recruiting': 'bg-pink-100 text-pink-700',
  'Security & Compliance': 'bg-slate-100 text-slate-700',
  'Marketing': 'bg-fuchsia-100 text-fuchsia-700',
  'Content Generation': 'bg-violet-100 text-violet-700',
  'Technical & Dev Tools': 'bg-gray-100 text-gray-700',
  'Troubleshooting': 'bg-amber-100 text-amber-700',
  'Customer Success': 'bg-lime-100 text-lime-700',
  'General': 'bg-neutral-100 text-neutral-700',
};

export function BotCard({ bot, onTryDemo, compact = false }: BotCardProps) {
  return (
    <div className="card p-4 flex flex-col h-full">
      <div className="flex items-start justify-between gap-2 mb-2">
        <Link
          to={`/bot/${bot.bot_slug}`}
          className="font-medium text-gray-900 hover:text-primary-600 transition-colors line-clamp-2 flex-1"
        >
          {bot.bot_name}
        </Link>
        <span
          className={cn(
            'shrink-0 px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1',
            categoryColors[bot.category] || categoryColors['General']
          )}
        >
          <CategoryIcon category={bot.category} className="w-3 h-3" />
        </span>
      </div>

      {!compact && bot.bot_description && (
        <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">
          {bot.bot_description}
        </p>
      )}

      <div className={cn('flex gap-2 mt-auto', compact && 'mt-2')}>
        <button
          onClick={() => onTryDemo?.(bot)}
          className="flex-1 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
        >
          Try Demo
        </button>
        <Link
          to={`/bot/${bot.bot_slug}`}
          className="px-3 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
