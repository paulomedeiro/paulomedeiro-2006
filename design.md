# Politikos V2 — Design System

## Direction
Data-driven futurista. Dark premium. Sente como uma sala de guerra eleitoral de alta tecnologia — CIA meets Silicon Valley.

## Colors
- Background: `#020408` (quase preto, toque de azul)
- Surface: `#080f1a` (painel escuro)
- Border: `#0d1f35` / `#1a3a5c` (linhas finas azuis)
- Primary: `#00c6ff` (ciano elétrico — dados, destaque)
- Accent: `#0078d4` (azul royal)
- Hot: `#ff4757` (vermelho urgência — ataques, alertas)
- Gold: `#f5a623` (dourado — IPER, métricas de destaque)
- Text: `#e8f4ff` (branco azulado)
- Muted: `#4a7a9b`

## Typography
- Display: `Syne` (700/800) — bold, geométrico, impacto
- Body: `DM Sans` (400/500) — legível, moderno
- Mono: `JetBrains Mono` — dados, métricas, código

## Visual Language
- Grade/grid lines na background (svg pattern)
- Glow effects nos CTAs e métricas (box-shadow cyan)
- Glassmorphism nos cards (background blur, border translúcido)
- Números com contagem animada (counter up)
- Partículas sutis no hero (canvas animado)
- Barras de dados animadas
- Badges "LIVE", "TEMPO REAL" pulsando

## Layout
- Full-width sections, max-w-7xl para conteúdo
- Hero: 100vh, headline grande, subtext, 2 CTAs, dashboard mockup abaixo do fold
- Seções com transições suaves via framer-motion (scroll-triggered)
- Mobile-first responsivo

## Anti-patterns a evitar
- Sem white backgrounds
- Sem rounded cards genéricos sem estilo
- Sem Inter/Roboto
- Sem paredes de texto sem hierarquia visual
