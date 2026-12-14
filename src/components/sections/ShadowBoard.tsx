import { ClipboardCheck, Cog, Hammer, Package, Paintbrush, PencilRuler, Ruler, Scissors, Wrench, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Painel de sombras (ferramentas com lugar definido), símbolo clássico do 5S. */
const slots: Array<{ icon: LucideIcon; placed: boolean }> = [
  { icon: Wrench, placed: true },
  { icon: Hammer, placed: true },
  { icon: Ruler, placed: true },
  { icon: Scissors, placed: true },
  { icon: PencilRuler, placed: false },
  { icon: Paintbrush, placed: true },
  { icon: Cog, placed: true },
  { icon: Package, placed: true },
  { icon: ClipboardCheck, placed: false },
];

export default function ShadowBoard() {
  return (
    <figure className="m-0">
      <div
        role="img"
        aria-label="Painel de ferramentas organizado, com um lugar demarcado para cada item"
        className="grid grid-cols-3 gap-3 rounded-2xl bg-navy-950 p-4 sm:gap-4 sm:p-6"
      >
        {slots.map(({ icon: Icon, placed }, i) => (
          <div
            key={i}
            className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-navy-400/40"
          >
            <Icon
              aria-hidden="true"
              strokeWidth={placed ? 1.75 : 1.25}
              style={placed ? { animationDelay: `${300 + i * 110}ms` } : undefined}
              className={cn(
                'h-1/2 w-1/2',
                placed ? 'text-white motion-safe:animate-settle' : 'text-navy-400/35',
              )}
            />
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-slate-500">Um lugar definido para cada coisa.</figcaption>
    </figure>
  );
}
