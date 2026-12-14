import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import Container from './Container';

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  tone?: 'light' | 'muted' | 'dark';
  /** "split": título fixo à esquerda, conteúdo à direita (desktop). */
  layout?: 'stacked' | 'split';
  children: ReactNode;
}

const tones = {
  light: 'bg-white',
  muted: 'bg-slate-50',
  dark: 'bg-navy-950',
};

export default function Section({ id, title, intro, tone = 'light', layout = 'stacked', children }: SectionProps) {
  const dark = tone === 'dark';
  const split = layout === 'split';
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={cn('py-16 sm:py-24', tones[tone])}>
      <Container className={cn(split && 'grid gap-10 lg:grid-cols-12 lg:gap-16')}>
        <header className={cn(split ? 'lg:col-span-4' : 'mb-12 max-w-2xl')}>
          <div className={cn(split && 'lg:sticky lg:top-28')}>
            <h2
              id={`${id}-titulo`}
              className={cn('text-3xl font-semibold leading-tight tracking-tight sm:text-4xl', dark ? 'text-white' : 'text-navy-950')}
            >
              {title}
            </h2>
            {intro && (
              <p className={cn('mt-4 text-lg leading-relaxed', dark ? 'text-navy-100' : 'text-slate-600')}>{intro}</p>
            )}
          </div>
        </header>
        <div className={cn(split && 'lg:col-span-8')}>{children}</div>
      </Container>
    </section>
  );
}
