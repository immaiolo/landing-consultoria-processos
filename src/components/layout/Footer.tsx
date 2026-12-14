import { siteConfig } from '@/config/site';
import Container from '@/components/ui/Container';

export default function Footer() {
  return (
    <footer className="bg-navy-950 pb-24 pt-10 text-sm text-navy-200 sm:pb-10">
      <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
            {siteConfig.email}
          </a>
          <a href="#privacidade" className="hover:text-white">
            Aviso de privacidade
          </a>
        </p>
      </Container>
    </footer>
  );
}
