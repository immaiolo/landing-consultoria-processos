import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import ContactForm from './ContactForm';
import PrivacyNotice from './PrivacyNotice';

export default function Contact() {
  return (
    <Section
      id="contato"
      tone="muted"
      title="Conte qual é o principal problema da sua empresa"
      intro="Fale pelo WhatsApp ou envie o formulário. Retornamos o contato para entender sua situação."
    >
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="space-y-6 lg:col-span-2">
          <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="whatsapp" className="w-full sm:w-auto">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Falar no WhatsApp
          </Button>
          <ul className="space-y-4 text-slate-700">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="break-all underline-offset-2 hover:underline">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
              <span>Atendimento em {siteConfig.region}</span>
            </li>
          </ul>
        </div>

        <div className="space-y-5 lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <ContactForm />
          </div>
          <PrivacyNotice />
        </div>
      </div>
    </Section>
  );
}
