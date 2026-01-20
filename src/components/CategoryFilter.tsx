import { cn } from '@/lib/utils';
import { CategoryIcon } from './CategoryIcon';
import { getAllCategories } from '@/data/botCatalog';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  botCount?: number;
}

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  botCount = 104,
}: CategoryFilterProps) {
  const categories = getAllCategories();

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium transition-colors',
          selectedCategory === null
            ? 'bg-primary-600 text-white'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        )}
      >
        All ({botCount})
      </button>

      {categories.map((category) => (
        <button
          key={category.slug}
          onClick={() =>
            onSelectCategory(selectedCategory === category.name ? null : category.name)
          }
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5',
            selectedCategory === category.name
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          )}
        >
          <CategoryIcon
            category={category.name}
            className={cn(
              'w-4 h-4',
              selectedCategory === category.name ? 'text-white' : ''
            )}
          />
          <span className="hidden sm:inline">{category.name}</span>
        </button>
      ))}
    </div>
  );
}
