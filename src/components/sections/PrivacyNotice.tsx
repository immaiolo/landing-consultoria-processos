import { siteConfig } from '@/config/site';

export default function PrivacyNotice() {
  return (
    <details id="privacidade" className="group rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
      <summary className="cursor-pointer font-medium text-navy-950">Aviso de privacidade (LGPD)</summary>
      <div className="mt-3 space-y-2">
        <p>
          <strong>Quem trata os dados:</strong> {siteConfig.name}. Contato para assuntos de privacidade:{' '}
          <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        <p>
          <strong>Dados coletados:</strong> nome, empresa, telefone e a descrição do problema informados no formulário.
        </p>
        <p>
          <strong>Finalidade:</strong> responder ao seu contato, entender sua necessidade e, se for o caso, apresentar uma proposta de atendimento.
        </p>
        <p>
          <strong>Base legal:</strong> seu consentimento (art. 7º, I, da Lei nº 13.709/2018) e, quando você solicita uma proposta, procedimentos preliminares relacionados a contrato (art. 7º, V).
        </p>
        <p>
          <strong>Compartilhamento:</strong> não vendemos seus dados. Eles podem passar por serviços necessários ao funcionamento do site e ao envio de e-mails.
        </p>
        <p>
          <strong>Armazenamento:</strong> mantemos os dados pelo tempo necessário para atender à sua solicitação e cumprir obrigações legais.
        </p>
        <p>
          <strong>Seus direitos:</strong> você pode pedir confirmação do tratamento, acesso, correção, anonimização, eliminação, portabilidade e revogar o consentimento a qualquer momento, pelo e-mail acima.
        </p>
        <p>Se preferir falar pelo WhatsApp, o tratamento das mensagens também segue a política de privacidade do WhatsApp.</p>
      </div>
    </details>
  );
}
