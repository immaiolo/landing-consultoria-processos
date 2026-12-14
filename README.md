# Landing page – Consultoria em processos

React + TypeScript + Tailwind CSS (Vite). Ícones: Lucide React. Fonte: IBM Plex Sans (self-hosted).

## Rodar
```bash
npm install
cp .env.example .env   # preencha WhatsApp, e-mail e endpoint do formulário
npm run dev            # desenvolvimento
npm run build          # gera /dist para publicar
```

## O que editar (procure por `TODO`)
- `src/config/site.ts`: nome, seu nome, e-mail, WhatsApp, região, foto (`aboutPhoto`).
- `src/data/content.ts`: textos das seções (inclusive "Sobre mim").
- `index.html`: título, descrição, canonical, Open Graph e JSON-LD (troque `seudominio.com.br` e o nome).
- `public/`: `sitemap.xml`, `robots.txt`, `og-image.png` (1200×630, crie e adicione) e a foto em `public/images/`.

## Formulário
`src/services/contact.ts` faz POST JSON para `VITE_CONTACT_ENDPOINT` (Formspree, Web3Forms, função serverless…).
Sem endpoint, abre o e-mail do visitante (mailto). Campos enviados: name, company, phone, problem, consent.

## Estrutura
```
src/
  components/ui/        Button, Container, Section
  components/layout/    Header, Footer, WhatsAppFloat
  components/sections/  Hero, Problems, Services, Segments, Process, Differential, About, Contact
  config/ data/ lib/ services/
```
