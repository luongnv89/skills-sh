import { ExternalLink, Terminal } from 'lucide-react';
import { Skill } from '@/types/skills';
import { cn } from '@/lib/utils';

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <a
      href={skill.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group block p-4 border border-border rounded-lg',
        'bg-background hover:bg-background/80',
        'transition-all duration-200',
        'hover:border-muted-foreground/50'
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-sm text-foreground group-hover:text-foreground/80 transition-colors">
            {skill.name}
          </span>
        </div>
        <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
        {skill.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        <span className="px-2 py-0.5 text-[10px] text-muted-foreground bg-border/50 rounded">
          {skill.category}
        </span>
        {skill.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-[10px] text-muted-foreground/70 bg-border/30 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}