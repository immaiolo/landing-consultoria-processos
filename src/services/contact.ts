import { siteConfig } from '@/config/site';

export interface ContactPayload {
  name: string;
  company: string;
  phone: string;
  problem: string;
  consent: boolean;
}

export type ContactResult = 'sent' | 'mailto';

/**
 * Envia o formulário. Com VITE_CONTACT_ENDPOINT definido, faz POST JSON
 * (compatível com Formspree, Web3Forms, EmailJS via proxy ou função serverless).
 * Sem endpoint, abre o e-mail do visitante com a mensagem preenchida.
 */
export async function sendContact(payload: ContactPayload): Promise<ContactResult> {
  if (!siteConfig.contactEndpoint) {
    const subject = encodeURIComponent(`Contato pelo site - ${payload.company}`);
    const body = encodeURIComponent(
      `Nome: ${payload.name}\nEmpresa: ${payload.company}\nTelefone: ${payload.phone}\n\nPrincipal problema:\n${payload.problem}`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    return 'mailto';
  }

  const response = await fetch(siteConfig.contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Falha no envio (HTTP ${response.status})`);
  return 'sent';
}
