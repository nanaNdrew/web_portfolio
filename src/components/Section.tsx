import React from 'react';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  title?: string;
  children: React.ReactNode;
}

export function Section({ id, title, children, className = '', ...props }: SectionProps) {
  return (
    <section id={id} className={`py-20 md:py-32 ${className}`} {...props}>
      {title && (
        <h2 className="text-3xl md:text-4xl font-bold mb-12 tracking-tight">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
