import { useRef, useState, type KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { segments } from '@/data/content';
import { cn } from '@/lib/cn';
import Section from '@/components/ui/Section';

export default function Segments() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = segments[active];

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = segments.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (e.key in keys) {
      e.preventDefault();
      setActive(keys[e.key]);
      tabs.current[keys[e.key]]?.focus();
    }
  }

  return (
    <Section
      id="segmentos"
      tone="muted"
      title="Segmentos atendidos"
      intro="Exemplos de como o trabalho se aplica em cada tipo de negócio."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div
          role="tablist"
          aria-label="Segmentos atendidos"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 lg:col-span-4 lg:flex-col lg:flex-nowrap lg:gap-1 lg:pb-0"
        >
          {segments.map(({ id, name, icon: Icon }, i) => (
            <button
              key={id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`aba-${id}`}
              type="button"
              aria-selected={i === active}
              aria-controls={`painel-${id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3 text-left font-medium transition-colors lg:border-transparent',
                i === active
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-300 bg-white text-navy-950 hover:bg-navy-100 lg:bg-transparent',
              )}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              {name}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`painel-${current.id}`}
          aria-labelledby={`aba-${current.id}`}
          tabIndex={0}
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8"
        >
          <h3 className="text-2xl font-semibold text-navy-950">{current.name}</h3>
          <p className="mt-1 text-slate-500">Exemplos de aplicação</p>
          <ul className="mt-6 space-y-4">
            {current.examples.map((example) => (
              <li key={example} className="flex gap-3 leading-relaxed text-slate-700">
                <Check className="mt-1 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                {example}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
