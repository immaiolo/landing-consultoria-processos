import { differentials } from '@/data/content';
import Section from '@/components/ui/Section';

export default function Differential() {
  return (
    <Section id="diferencial" tone="dark" title="Mais do que organizar: enxergar, estruturar e decidir melhor">
      <p className="-mt-6 mb-12 max-w-2xl text-lg leading-relaxed text-navy-100">
        O objetivo é ajudar o empresário a enxergar os problemas da operação, estruturar processos e tomar decisões melhores, com
        conhecimento de produção e a inteligência artificial como apoio.
      </p>
      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {differentials.map(({ title, text }) => (
          <div key={title} className="border-t border-white/20 pt-5">
            <dt className="text-lg font-semibold text-white">{title}</dt>
            <dd className="mt-1.5 leading-relaxed text-navy-200">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
