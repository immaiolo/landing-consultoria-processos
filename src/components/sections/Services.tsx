import { services } from '@/data/content';
import Section from '@/components/ui/Section';

export default function Services() {
  return (
    <Section
      id="servicos"
      title="Serviços oferecidos"
      intro="Do diagnóstico ao acompanhamento, cada serviço é adaptado ao tamanho e à rotina da sua empresa."
    >
      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {services.map(({ icon: Icon, title, text }) => (
          <li key={title} className="grid gap-2 py-6 transition-colors hover:bg-navy-50/60 sm:grid-cols-12 sm:gap-8 sm:px-3">
            <h3 className="flex items-start gap-3 text-lg font-semibold text-navy-950 sm:col-span-5">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-navy-600" aria-hidden="true" />
              {title}
            </h3>
            <p className="leading-relaxed text-slate-600 sm:col-span-7">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
