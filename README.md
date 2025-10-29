# Estudando para o Enem

Versão web do aplicativo de estudo, tema pastel-cream minimalista.
Funcionalidades: login por apelido, flashcards, quiz por área, simulado cronometrado, histórico, gráficos (Recharts), medalhas, pomodoro, exportar histórico.

## Como usar (localmente)
1. Instale Node.js (>16).
2. No terminal, dentro da pasta do projeto:
   ```bash
   npm install
   npm run dev
   ```
3. Abra o endereço mostrado pelo Vite (ex: http://localhost:5173).

## Build para produção
```bash
npm run build
npm run preview
```

## Observações
- O projeto usa `localStorage` para salvar histórico, medalhas e usuário no navegador.
- Para compartilhar publicamente, faça hosting (Netlify, Vercel, GitHub Pages with adapter).
