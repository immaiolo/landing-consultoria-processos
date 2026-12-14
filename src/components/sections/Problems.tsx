import { problems } from '@/data/content';
import Section from '@/components/ui/Section';

export default function Problems() {
  return (
    <Section
      id="problemas"
      layout="split"
      tone="muted"
      title="Problemas que ajudamos a resolver"
      intro="Situações comuns em pequenas empresas, que tomam tempo e dinheiro todos os dias."
    >
      <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {problems.map(({ icon: Icon, title, text }) => (
          <li key={title} className="border-t-2 border-navy-900 pt-5">
            <Icon className="h-6 w-6 text-navy-600" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-semibold text-navy-950">{title}</h3>
            <p className="mt-1.5 leading-relaxed text-slate-600">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
