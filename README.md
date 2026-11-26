# Calculadora

Calculadora web responsiva (mobile-first) feita com **HTML, CSS e JavaScript puros**, sem frameworks e sem `eval()`.

## Interfaces telas

<img src="./icons/principal.png" alt="" />

## Recursos

- Operações básicas, encadeamento (`12 × 4 − 8 = 40`) e `=` repetido (`2 + 3 = = =` → 11)
- Porcentagem, inversão de sinal, apagar dígito e limpar tudo
- Precisão decimal (`0,1 + 0,2 = 0,3`), separador de milhar pt-BR e notação científica
- Tratamento de divisão por zero
- Teclado físico, tema claro/escuro (salvo no navegador) e histórico das últimas 10 operações
- 6 skins de cores (Clássico, Oceano, Menta, Uva, Sakura, Grafite), cada uma com versão clara e escura — botão 🎨
- Copiar resultado (clique duplo ou toque longo no display)
- Acessível (aria-labels, foco visível, contraste AA) e instalável como PWA (funciona offline)

## Como usar

Abra `index.html` no navegador. Para testar o PWA/offline, sirva por HTTP, por exemplo:

```
npx serve .
```

## Atalhos de teclado

| Tecla | Ação |
|---|---|
| `0-9` | Dígitos |
| `,` ou `.` | Decimal |
| `+ - * /` | Operadores (`*` = ×, `/` = ÷) |
| `Enter` ou `=` | Igual |
| `Backspace` | Apagar dígito |
| `Esc` ou `Delete` | Limpar tudo (AC) |
| `%` | Porcentagem |

## Estrutura

```
calculadora/
├── index.html
├── manifest.webmanifest
├── service-worker.js
├── README.md
├── TESTES.md
├── css/style.css
├── js/script.js
└── icons/ (icon-192.png, icon-512.png)
```

## Capturas de tela

_(adicione aqui: `docs/mobile.png`, `docs/desktop.png`)_

## Publicar de graça (o service worker exige HTTPS)

**GitHub Pages**
1. Crie um repositório no GitHub e envie o conteúdo da pasta `calculadora`.
2. Em *Settings → Pages*, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Aguarde e acesse `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

**Netlify**
1. Acesse app.netlify.com → *Add new site → Deploy manually*.
2. Arraste a pasta `calculadora` para a área indicada.
3. Use a URL `https://...netlify.app` gerada (HTTPS automático).
