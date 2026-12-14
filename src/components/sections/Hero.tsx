import { ArrowDown, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import ShadowBoard from './ShadowBoard';

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-7">
          <h1
            id="inicio-titulo"
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-navy-950 sm:text-5xl lg:text-[3.4rem]"
          >
            Melhoria de processos, organização operacional e eficiência para pequenas empresas
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Ajudamos empresas a organizar suas operações, identificar desperdícios, melhorar fluxos de trabalho e aumentar a eficiência.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="primary">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Falar no WhatsApp
            </Button>
            <Button href="#servicos" variant="secondary">
              Ver serviços
              <ArrowDown className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <ShadowBoard />
        </div>
      </Container>
    </section>
  );
}
