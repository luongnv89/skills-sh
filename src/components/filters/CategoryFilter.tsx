import { CATEGORIES, Category } from '@/types/skills';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selectedCategory: Category | 'All';
  onSelectCategory: (category: Category | 'All') => void;
}

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  const categories: (Category | 'All')[] = ['All', ...CATEGORIES];

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={cn(
            'px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
            selectedCategory === category
              ? 'bg-foreground text-background'
              : 'bg-border/50 text-muted-foreground hover:bg-border hover:text-foreground'
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}