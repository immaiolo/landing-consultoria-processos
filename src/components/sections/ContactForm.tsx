import { useState, type FormEvent, type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { sendContact } from '@/services/contact';
import Button from '@/components/ui/Button';

interface FormState {
  name: string;
  company: string;
  phone: string;
  problem: string;
  consent: boolean;
  website: string; // campo isca (anti-spam), deve ficar vazio
}
type Errors = Partial<Record<keyof FormState, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

const initial: FormState = { name: '', company: '', phone: '', problem: '', consent: false, website: '' };

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-navy-950 placeholder:text-slate-400 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/30 aria-[invalid=true]:border-red-600';

function formatPhone(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Informe seu nome.';
  if (v.company.trim().length < 2) e.company = 'Informe o nome da empresa.';
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Informe um telefone com DDD.';
  if (v.problem.trim().length < 10) e.problem = 'Descreva, em poucas palavras, o principal problema.';
  if (!v.consent) e.consent = 'Para enviar, é preciso concordar com o aviso de privacidade.';
  return e;
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy-950">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-erro`} role="alert" className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const update = (field: keyof FormState, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };
  const aria = (id: string, error?: string) => ({
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-erro` : undefined,
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`f-${firstInvalid}`)?.focus();
      return;
    }
    if (values.website) {
      setStatus('sent'); // robô: finge sucesso, não envia
      return;
    }
    setStatus('sending');
    try {
      const result = await sendContact({
        name: values.name.trim(),
        company: values.company.trim(),
        phone: values.phone,
        problem: values.problem.trim(),
        consent: true,
      });
      setStatus(result);
      setValues(initial);
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id="f-name" label="Nome" error={errors.name}>
        <input id="f-name" type="text" autoComplete="name" className={inputClass} value={values.name} onChange={(e) => update('name', e.target.value)} {...aria('f-name', errors.name)} />
      </Field>
      <Field id="f-company" label="Empresa" error={errors.company}>
        <input id="f-company" type="text" autoComplete="organization" className={inputClass} value={values.company} onChange={(e) => update('company', e.target.value)} {...aria('f-company', errors.company)} />
      </Field>
      <Field id="f-phone" label="Telefone (com DDD)" error={errors.phone}>
        <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 90000-0000" className={inputClass} value={values.phone} onChange={(e) => update('phone', formatPhone(e.target.value))} {...aria('f-phone', errors.phone)} />
      </Field>
      <Field id="f-problem" label="Principal problema da empresa" error={errors.problem}>
        <textarea id="f-problem" rows={4} className={inputClass} value={values.problem} onChange={(e) => update('problem', e.target.value)} {...aria('f-problem', errors.problem)} />
      </Field>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="f-website">Não preencha este campo</label>
        <input id="f-website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update('website', e.target.value)} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
          <input
            id="f-consent"
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 rounded border-slate-400 accent-navy-900"
            checked={values.consent}
            onChange={(e) => update('consent', e.target.checked)}
            {...aria('f-consent', errors.consent)}
          />
          <span>Li e concordo com o tratamento dos meus dados conforme o aviso de privacidade desta página.</span>
        </label>
        {errors.consent && (
          <p id="f-consent-erro" role="alert" className="mt-1.5 text-sm text-red-700">
            {errors.consent}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Send className="h-5 w-5" aria-hidden="true" />}
        {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
      </Button>

      <div aria-live="polite">
        {(status === 'sent' || status === 'mailto') && (
          <p className="flex items-start gap-2 rounded-lg bg-navy-50 p-4 text-sm text-navy-900">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            {status === 'sent'
              ? 'Mensagem enviada. Retornaremos o contato pelo telefone informado.'
              : 'Abrimos o seu aplicativo de e-mail com a mensagem pronta. É só enviar.'}
          </p>
        )}
        {status === 'error' && (
          <p className="flex items-start gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.
          </p>
        )}
      </div>
    </form>
  );
}
