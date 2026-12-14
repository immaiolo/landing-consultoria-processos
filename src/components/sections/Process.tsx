import { processSteps } from '@/data/content';
import Section from '@/components/ui/Section';

export default function Process() {
  return (
    <Section
      id="como-funciona"
      title="Como funciona nosso trabalho"
      intro="Um processo simples, em cinco etapas, para sair do problema e chegar a uma rotina organizada."
    >
      <ol className="relative grid list-none gap-0 p-0 lg:grid-cols-5 lg:gap-8">
        <div aria-hidden="true" className="absolute left-5 right-0 top-5 hidden h-px bg-navy-200 lg:block" />
        {processSteps.map(({ title, text }, i) => (
          <li
            key={title}
            className="relative pb-9 pl-14 before:absolute before:bottom-0 before:left-5 before:top-10 before:w-px before:bg-navy-200 last:pb-0 last:before:hidden lg:p-0 lg:pt-14 lg:before:hidden"
          >
            <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-semibold text-white">
              {i + 1}
            </span>
            <h3 className="text-lg font-semibold text-navy-950">{title}</h3>
            <p className="mt-1.5 leading-relaxed text-slate-600">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
