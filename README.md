<div align="center">
  <img src="public/icon/soaken-128.png" width="96" height="96" alt="Soaken logo" />
  <h1>Soaken</h1>
  <p><strong>Aprenda idiomas com qualquer áudio do seu PC</strong></p>
  <p>
    <a href="#-sobre">Sobre</a> •
    <a href="#-features">Features</a> •
    <a href="#-demo">Demo</a> •
    <a href="#-stack">Stack</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-projeto">Projeto</a> •
    <a href="#-roadmap">Roadmap</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/status-em%20desenvolvimento-yellow" alt="Status" />
    <img src="https://img.shields.io/badge/Next.js-16-black" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-5-blue" alt="TypeScript" />
    <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
  </p>
</div>

---

> O Soaken escuta vídeos, séries e calls no seu computador, transcreve ao vivo e transforma tudo em prática de fala e pronúncia. Um tutor de idiomas que mora numa barrinha flutuante sobre qualquer aplicativo do Windows.

## 📌 Sobre

Você assistiu mil horas de séries e vídeos em outro idioma — mas ainda gela na hora de abrir a boca.

O Soaken resolve isso: ele captura o áudio do sistema em tempo real, transcreve o que está sendo falado, e vira aquilo em treino de fala com correção de pronúncia na hora. Tudo sem sair do que você já está assistindo.

## ✨ Features

| Feature | Descrição |
|---------|-----------|
| **Captura ao vivo** | Áudio do sistema capturado e transcrito em tempo real |
| **Waveform animado** | Visualização de áudio com 84 barras animadas |
| **Transcrição + tradução** | Frase por frase no seu idioma |
| **Correção de pronúncia** | Nota e feedback de entonação |
| **Auto-treino** | Repita em voz alta e receba análise |
| **8 idiomas** | Inglês, Coreano, Japonês, Chinês, Espanhol, Francês, Alemão, Italiano |
| **i18n PT/EN** | Site totalmente traduzido para português e inglês |
| **Modos de processamento** | No aplicativo, transcrição e análise dependem do modo e do provedor configurado |

## 🎥 Demo

A demonstração da vitrine toca um trecho licenciado de *Tears of Steel* e sincroniza a transcrição em dez idiomas. Não captura o microfone. Veja [créditos e licença](public/demo/ATTRIBUTION.txt).

## 🧱 Stack

| Camada | Tecnologia |
|--------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Linguagem** | TypeScript 5 |
| **Estilos** | CSS puro (sem frameworks) |
| **i18n** | Idioma do site definido no servidor por país; o seletor da cena muda apenas a transcrição |
| **Animação** | CSS e IntersectionObserver, respeitando movimento reduzido |
| **Deploy** | Vercel, Netlify ou qualquer servidor Node |

## 🚀 Quick Start

```bash
git clone https://github.com/JoelSantos-JS/Soaken.git
cd soaken
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Comandos

Instale o Chromium do Playwright uma vez com `npx playwright install chromium`.

```bash
npm run build   # build de produção
npm start       # servidor de produção
npm run lint    # verifica lint
npm test        # navegação, vídeo, idiomas e acessibilidade (execute o build antes)
```

## 📁 Projeto

```
src/
├── app/
│   ├── globals.css         # Estilos globais
│   ├── layout.tsx          # Fontes locais, metadados e idioma do site
│   └── page.tsx            # Página principal (todas as seções)
├── components/
│   ├── Header.tsx          # Navegação responsiva
│   ├── Landing.tsx         # Todas as seções da vitrine
│   ├── FloatingBar.tsx     # Simulação da barra na abertura
│   └── Scene.tsx           # Vídeo e transcrição sincronizada
└── lib/
    ├── i18n-context.tsx    # Provider e hook useI18n
    └── translations.ts     # Strings PT/EN
```

## 🗺️ Roadmap

- [x] Landing page com design original
- [x] i18n português/inglês
- [x] Responsividade mobile
- [x] Waveform animado
- [x] Scroll reveal nas seções
- [ ] Página de download do app
- [ ] Página de privacidade
- [ ] SEO completo (meta tags, Open Graph)

## 🤝 Contribuindo

1. Fork o projeto
2. Branch: `git checkout -b feature/nome`
3. Commit: `git commit -m 'feat: descrição'`
4. Push: `git push origin feature/nome`
5. Abra um Pull Request

## 📄 Licença

MIT.

---

<p align="center">Feito para quem aprende de verdade.</p>
