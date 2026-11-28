import React from 'react';
import { cn } from '@/lib/utils';
import {
  Users,
  Database,
  Gauge,
  Trophy,
  Award,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  users: Users,
  database: Database,
  gauge: Gauge,
  trophy: Trophy,
  award: Award,
  layers: Layers,
};

export function HighlightCard({
  metric,
  context,
  summary,
  icon = 'layers',
  href,
  className,
}) {
  const Card = href ? 'a' : 'div';
  const IconComponent = ICON_MAP[icon] || Layers;

  return (
    <Card
      {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'flex flex-col rounded-[2rem] border border-white/5',
        'bg-white/3',
        'p-6 text-start sm:p-8',
        'hover:border-custom-accent/30 hover:bg-white/5 group',
        'min-w-[300px] max-w-[320px] sm:max-w-[320px] shrink-0',
        'transition-all duration-300',
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-custom-accent/10 text-custom-accent transition-colors duration-300 group-hover:border-custom-accent/50">
          <IconComponent className="h-6 w-6" />
        </div>
        <div className="flex flex-col items-start">
          <h3 className="text-md font-bold text-white leading-none mb-1.5 group-hover:text-custom-accent transition-colors duration-300">
            {metric}
          </h3>
          <p className="text-sm font-semibold text-custom-accent">
            {context}
          </p>
        </div>
      </div>
      <p className="sm:text-md mt-6 text-sm text-custom-muted leading-relaxed opacity-80">
        {summary}
      </p>
    </Card>
  );
}
