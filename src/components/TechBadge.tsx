import React from 'react';

export function TechBadge({ tech }: { tech: string }) {
  return (
    <span className="px-3 py-1 text-sm font-medium bg-muted text-muted-foreground rounded-full border border-border">
      {tech}
    </span>
  );
}
