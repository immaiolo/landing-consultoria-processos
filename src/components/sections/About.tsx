import { GraduationCap, HardHat, User } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { about } from '@/data/content';
import Section from '@/components/ui/Section';

export default function About() {
  const credentialIcons = { estudo: GraduationCap, trabalho: HardHat };
  return (
    <Section id="sobre" title="Sobre mim">
      <div className="grid items-start gap-10 md:grid-cols-12 md:gap-14">
        <div className="mx-auto w-full max-w-xs md:col-span-4 md:max-w-none">
          {siteConfig.aboutPhoto ? (
            <img
              src={siteConfig.aboutPhoto}
              alt={`Foto profissional de ${siteConfig.owner}`}
              width={480}
              height={600}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400">
              <User className="h-12 w-12" aria-hidden="true" />
              <span className="text-sm">Foto profissional</span>
            </div>
          )}
        </div>
        <div className="md:col-span-8">
          <h3 className="text-2xl font-semibold text-navy-950">{siteConfig.owner}</h3>
          <p className="mt-1 text-slate-500">Consultor em processos de produção</p>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {about.credentials.map(({ text, kind }) => {
              const Icon = credentialIcons[kind];
              return (
                <li key={text} className="flex items-center gap-3 font-medium text-navy-950">
                  <Icon className="h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                  {text}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
