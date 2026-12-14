import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Settings, X } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { navItems } from '@/data/content';
import { whatsappUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Ir para o conteúdo
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-2.5 font-semibold text-navy-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white">
            <Settings className="h-5 w-5" aria-hidden="true" />
          </span>
          {siteConfig.name}
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-navy-900">
              {item.label}
            </a>
          ))}
          <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer" size="sm">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar no WhatsApp
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy-900 hover:bg-navy-50 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </Container>

      {open && (
        <nav id="menu-mobile" aria-label="Principal (celular)" className="border-t border-slate-200 bg-white lg:hidden">
          <Container className="flex flex-col py-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-slate-100 py-3.5 text-base font-medium text-navy-950 last:border-0"
              >
                {item.label}
              </a>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
