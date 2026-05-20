# Dr. Alysson Zanatta — Design System

> Ginecologia · Endometriose · Cirurgia Ginecológica Laparoscópica  
> Brasília / DF

This is the visual and editorial system for the personal medical brand of **Dr. Alysson Zanatta**, a gynecological surgeon specialised in endometriosis, female-infertility surgery and laparoscopic gynaecology. It is used to produce the institutional website, social-media graphics, printed materials and patient-facing communications.

The system was authored from the project briefing (`uploads/Dr. Alysson briefing.pdf`), the existing brand mark (`assets/logo-alysson-zanatta.png`) and two visual references provided by the doctor:

- **Elevare** (cirurgia plástica) — for sophistication, warm-cream palette, elegant serif display.
- **Dr. Giovanni Carriere** (otorrino, Roma) — for medical clarity, statistics row, patient-facing photography.

> **Important:** this is an *original* system. We do not copy any third-party brand UI; the references above are used only for tone / mood.

---

## 1. Brand snapshot

| | |
|---|---|
| **Doctor** | Alysson Zanatta |
| **CRM** | 19471/DF · 113995/SP · RQE 11186/DF |
| **Especialidades** | Ginecologia · Endometriose · Cirurgia Ginecológica Laparoscópica · Infertilidade Feminina |
| **Foco principal** | Cirurgias e procedimentos hospitalares |
| **Personas** | Mulheres com Endometriose · Mulheres com TPM Crônica · Mulheres com Infertilidade |
| **Diferenciais** | Experiência cirúrgica · Empatia · Resultados · Postura ética e humanista |
| **Tom de voz** | Acolhedor, humano, foco em empatia |
| **Objetivo do site** | Posicionamento de autoridade e credibilidade (foco em conversão) |
| **Agendamento** | Botão direto para o WhatsApp da secretaria |
| **Endereço** | SEPS 707/909 — Centro Médico Júlio Adnet — Bloco B, Salas 320 e 321 — Brasília / DF |
| **Telefone** | (61) 3222-1550 |
| **WhatsApp** | (61) 99922-5358 |
| **Horário** | Seg a Sex, 8h–18h |
| **Social** | youtube.com/@alyssonzanatta · instagram.com/alyssonzanatta |

---

## 2. Content fundamentals

The voice is **warm, careful and authoritative** — like a senior doctor who has time to listen. Portuguese (Brasil) only.

- **Pronome** "você" — never "tu", never tutoring or talking down. The doctor addresses the patient as an adult.
- **Frases curtas**, ritmo calmo. Two short sentences beat one long one.
- **Vocabulário acessível**: prefer "dor pélvica" over "algia pélvica", "exames" over "propedêutica". Medical terms appear *with* a one-line explanation.
- **Sentence case** in headlines and buttons. Reserve UPPERCASE only for short eyebrows / labels (≤ 14 chars) with wide tracking.
- **Emoji: nunca.** This brand never uses emoji.
- **No clickbait.** No "REVOLUCIONÁRIO", "EXCLUSIVO", no fake urgency, no clinical promises. CFM compliance is a hard rule: never promise results, never use before/after-without-criteria, never disparage colleagues, never use sponsored testimonials. (See `briefing.pdf` §7 NOTA IMPORTANTE.)
- **CTA copy** is always action + benefit + low-pressure:
  - ✅ "Agendar avaliação"
  - ✅ "Falar com a secretaria"
  - ✅ "Tirar minhas dúvidas"
  - ❌ "Compre agora", "Garanta sua vaga", "Última chance"
- **First-person plural** ("nossa equipe", "nosso consultório") for the clinic surface; **first-person singular** for the doctor's personal letter ("recebo cada paciente…").
- **Numbers spelled out** up to "nove"; numerals from "10" onward. Years and clinical stats always as numerals.

### Example voice samples

> *Headline:* "Endometriose tem tratamento — e ele começa por ouvir você."  
> *Subhead:* "Há mais de 20 anos, o Dr. Alysson dedica sua prática à investigação e cirurgia de doenças que ainda são pouco compreendidas."  
> *CTA:*    "Agendar avaliação"  
> *Eyebrow:* "SOBRE A CLÍNICA"

---

## 3. Visual foundations

### 3.1 Color
- **Primary** is `#C69863` — a champagne / brushed-copper. It carries authority without feeling clinical, and pairs with the watercolour-lotus mark.
- **Background** is pure white (per the briefing) with a secondary warm-cream wash `#FBF7F1` used for alternate sections, hero washes and quote blocks.
- **Neutrals lean warm.** Every grey carries a touch of brown chroma. Cold blue-greys are forbidden.
- **Semantic colours** are all desaturated and warm: success is sage, danger is terracotta, warning is amber-on-tone. Never bright red, never minty green.
- **Accents** are reserved. Outside the primary, accents appear only as: (a) the soft pill / highlight under display text, (b) the WhatsApp action (uses brand primary, never WhatsApp green), and (c) very subtle organic shapes lifted from the logo.

### 3.2 Type
- **Display:** **Cormorant Garamond** at weight 500, often with selected italic 500 fragments for emphasis ("a *Roma*."-style accent). Tracking is slightly negative on large sizes.
- **Body / UI:** **Nunito Sans**, weights 400 / 600. Warm, humanist, very readable — pairs naturally with Cormorant.
- **Eyebrow / label:** Nunito Sans 600, uppercase, tracking 0.22em, in `--az-primary-700`.
- No third family. No Inter / Roboto / Arial / Fraunces.

### 3.3 Backgrounds & imagery
- Photography is **warm, naturally-lit, soft-focus**. Patients are real women (we use placeholders until photo-shoot delivery), not stock models in lab coats.
- Imagery is grouped into three buckets: (1) **portrait** of the doctor, (2) **anatomical / scientific** (laparoscopic frames, illustrations of pelvis — discreet, never gory, monochrome wash in primary), (3) **lifestyle** of patients (face partly turned, no eye contact required).
- Backgrounds are mostly white. Section transitions use the cream wash. Avoid full gradient pages.
- The logo's watercolour lotus is the only "organic" decorative shape on the site. A reduced, single-tone version is used as a subtle section divider / quote ornament.

### 3.4 Shape language
- **Corners:** generous, but not bubbly. Cards: 20px. Pills: full. Inputs: 12px. Images: 12–20px. Buttons: always pill.
- **Hairlines** (1px) in `--az-line` (#E8DDD0) — never #ddd or #ccc.
- **Shadows** are warm-brown, low-opacity, far-offset — they should feel like late-afternoon light, never lifted-card-on-blue-shadow. Never use `box-shadow: 0 4px 8px rgba(0,0,0,.1)`.
- **No left-border accent cards.** No emoji cards. No purple-to-pink gradients.

### 3.5 Motion
- All transitions are **180–260 ms** with `cubic-bezier(.22,.61,.36,1)` (ease-out gentle).
- Hovers are quiet: a 1–2% darken on the colour, never a scale > 1.02.
- Press states translateY(1px). No bounce, no spring overshoot.
- Page entrances: fade + 8px translateY, 320ms.

### 3.6 Layout
- 12-column desktop grid, 96px outer gutter at 1440. Sections breathe — 96–128px vertical rhythm.
- Headlines occupy ≤ 8 columns. Body never wider than 64 ch.
- **Stats row** (e.g. "+20 anos de experiência · +5.000 cirurgias · 98% de pacientes satisfeitas") is a defining pattern — used once on the homepage, never more than once per page.
- The footer carries CRM + endereço + horário + WhatsApp + uma linha de compliance CFM. Sempre.

---

## 4. Iconography

The brand uses **Lucide** icons (cdn: `https://unpkg.com/lucide-static@latest/icons/<name>.svg`) at 1.5px stroke, sized 20–24px in UI and 32–40px in feature cards. Stroke colour: `--az-primary-700` on white, `--az-primary` on cream.

- **No emoji** anywhere.
- **No filled icons** — outline only.
- **No hand-drawn SVGs.** If a custom mark is needed (the lotus, a uterus illustration), use a real illustration asset — fall back to a captioned placeholder rather than improvise.

The logo's lotus motif is also available as a **single-tone glyph** (will be commissioned). Until delivered, we use the watermark version of the full logo or a placeholder.

---

## 5. Repository map

```
.
├── README.md                        ← you are here
├── SKILL.md                         ← Claude-Code-compatible skill
├── colors_and_type.css              ← tokens (CSS vars + utility classes)
├── assets/
│   ├── logo-alysson-zanatta.png     ← official mark (watercolour lotus)
│   ├── ref-elevare.png              ← reference (tone)
│   └── ref-giovanni-carriere.png    ← reference (tone)
├── preview/                         ← Design System tab cards
│   ├── colors-primary.html
│   ├── colors-neutrals.html
│   ├── colors-semantic.html
│   ├── type-display.html
│   ├── type-body.html
│   ├── type-eyebrow.html
│   ├── spacing-scale.html
│   ├── radius.html
│   ├── shadow.html
│   ├── components-buttons.html
│   ├── components-cards.html
│   ├── components-form.html
│   ├── components-stats.html
│   ├── brand-logo.html
│   └── brand-voice.html
├── ui_kit/
│   ├── index.html                   ← interactive click-thru
│   ├── HomeScreen.jsx
│   ├── SobreScreen.jsx
│   ├── EspecialidadeScreen.jsx
│   ├── ContatoScreen.jsx
│   ├── components.jsx               ← Nav, Footer, Button, StatRow, Card, …
│   └── data.js
└── uploads/                         ← raw briefing + page renders
```

---

## 6. Caveats / open questions

- **Photography is placeholder.** Need a guided shoot of the doctor, the clinic and 2–3 patient situations. Until delivered we show captioned slots.
- **Lotus glyph** (single-tone version of the mark, for favicon / loaders / dividers) is not yet provided; we render a placeholder.
- **CFM compliance** copy in the footer should be reviewed by Dr. Alysson before publication.
- **Secondary specialty pages** (TPM crônica, sangramento aumentado) re-use the same Especialidade template — copy is provisional.
