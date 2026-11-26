# Projeto Inicial: Calculadora Responsiva (HTML + CSS + JavaScript)

**Data:** 24 de novembro de 2026
**Objetivo:** Criar uma calculadora web, responsiva (mobile-first), funcionando bem no celular, usando apenas HTML, CSS e JavaScript puro (sem frameworks).

---

## Como usar este documento

1. Execute os prompts **na ordem** (Etapa 1 → Etapa 12).
2. Copie o bloco **Prompt** de cada etapa e envie ao assistente (Claude Code).
3. Ao terminar e validar o **Checklist de aceite**, troque o status da etapa.
4. Não avance para a próxima etapa sem a anterior estar `✅ Concluído`.

### Legenda de status

| Status | Significado |
|---|---|
| ⬜ Pendente | Ainda não iniciada |
| 🟡 Em andamento | Sendo executada agora |
| ✅ Concluído | Feita e validada pelo checklist |
| ❌ Bloqueado | Há um problema impedindo o avanço |

### Painel geral de progresso

| # | Etapa | Status |
|---|---|---|
| 1 | Estrutura de pastas e arquivos | ✅ Concluído |
| 2 | HTML semântico e acessível | ✅ Concluído |
| 3 | CSS base: variáveis, reset e tema | ✅ Concluído |
| 4 | Layout da calculadora (display + grid de teclas) | ✅ Concluído |
| 5 | Responsividade mobile-first | ✅ Concluído |
| 6 | Lógica JavaScript: estado e operações básicas | ✅ Concluído |
| 7 | Lógica JavaScript: casos especiais e erros | ✅ Concluído |
| 8 | Suporte a teclado físico | ✅ Concluído |
| 9 | Histórico e tema claro/escuro (extra) | ✅ Concluído |
| 10 | Acessibilidade e experiência no celular | ✅ Concluído |
| 11 | Testes manuais e revisão de código | 🟡 Em andamento |
| 12 | PWA / publicação (extra) | 🟡 Em andamento |

---

## Contexto fixo (cole junto com a Etapa 1)

> Você é um desenvolvedor front-end sênior. Estamos construindo uma calculadora web em **HTML, CSS e JavaScript puros**, sem bibliotecas ou frameworks. O projeto deve ser **mobile-first e responsivo**, funcionar bem em celulares (toque), tablets e desktop. Escreva código limpo, comentado em português, com nomes de variáveis claros em inglês ou português (mantenha um padrão único). Trabalhe sempre dentro da pasta `c:\dev\calculadora`. A cada etapa, altere apenas o que foi pedido e me diga quais arquivos mudaram.

---

## Etapa 1 — Estrutura de pastas e arquivos

**Status:** ⬜ Pendente

**Objetivo:** Criar o esqueleto do projeto.

**Prompt:**

```
Crie a estrutura inicial do projeto da calculadora em c:\dev\calculadora com:

calculadora/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md

Regras:
- index.html deve ter apenas o boilerplate HTML5 (doctype, lang="pt-BR", charset UTF-8,
  meta viewport "width=device-width, initial-scale=1", title "Calculadora"),
  link para css/style.css e script js/script.js com defer.
- style.css e script.js podem ter apenas um comentário de cabeçalho por enquanto.
- README.md com: nome do projeto, descrição curta e como abrir (abrir index.html no navegador).
Ao final, liste a árvore de arquivos criada.
```

**Checklist de aceite:**
- [ ] Pasta `calculadora` com os 4 arquivos e as 2 subpastas
- [ ] Abrir `index.html` no navegador não gera erros no console
- [ ] A meta tag viewport está presente

---

## Etapa 2 — HTML semântico e acessível

**Status:** ⬜ Pendente

**Objetivo:** Montar toda a estrutura visual da calculadora em HTML.

**Prompt:**

```
No index.html, construa a estrutura da calculadora dentro de <main>:

1. Um container <section class="calculator" aria-label="Calculadora">.
2. Um display com duas linhas:
   - <div class="display__previous" aria-hidden="true"></div>  (expressão anterior, menor)
   - <output class="display__current" aria-live="polite">0</output>  (valor atual, maior)
3. Um grid de botões (<div class="keys">) com <button type="button"> para cada tecla,
   usando data-attributes para identificar a função:
   - Números: data-number="0" a "9"
   - Decimal: data-action="decimal" (texto ",")
   - Operadores: data-operator="add" (+), "subtract" (−), "multiply" (×), "divide" (÷)
   - Igual: data-action="equals" (=)
   - Limpar tudo: data-action="clear" (texto "AC")
   - Apagar um dígito: data-action="delete" (texto "⌫")
   - Porcentagem: data-action="percent" (%)
   - Inverter sinal: data-action="sign" (±)

Ordem das teclas (4 colunas x 5 linhas):
AC  ±  %  ÷
7   8  9  ×
4   5  6  −
1   2  3  +
0 (ocupa 2 colunas)  ,  =

Regras:
- Cada botão com aria-label descritivo (ex.: "Dividir", "Apagar", "Igual").
- Classes BEM: keys__btn, keys__btn--operator, keys__btn--action, keys__btn--equals, keys__btn--zero.
- Sem CSS inline e sem JavaScript inline.
```

**Checklist de aceite:**
- [ ] 19 botões presentes, na ordem correta
- [ ] Todos com `type="button"` e `aria-label` quando o texto não for claro
- [ ] Estrutura sem estilo aparece legível (apenas empilhada)

---

## Etapa 3 — CSS base: variáveis, reset e tema

**Status:** ⬜ Pendente

**Objetivo:** Definir a identidade visual e o reset.

**Prompt:**

```
No css/style.css, crie a base de estilos:

1. Reset moderno: box-sizing: border-box, margin 0, remover estilos padrão de button.
2. Variáveis CSS em :root:
   --bg, --surface, --display-bg, --text, --text-muted,
   --key-number, --key-action, --key-operator, --key-equals,
   --key-text, --radius, --gap, --shadow, --font-display, --font-keys
   Use uma paleta escura elegante (fundo #121212, teclas numéricas #2b2b2f,
   ações #4a4a52, operadores e igual em laranja #ff9f0a).
3. Estrutura para tema claro: bloco [data-theme="light"] sobrescrevendo as variáveis.
4. body: min-height: 100dvh, fonte system-ui (sans-serif), cor e fundo via variáveis,
   display: grid; place-items: center.
5. Remover o realce azul do toque no celular: -webkit-tap-highlight-color: transparent.
6. Evitar zoom por duplo toque nos botões: touch-action: manipulation.

Não estilize ainda o layout da calculadora (isso é a Etapa 4).
```

**Checklist de aceite:**
- [ ] Fundo escuro aplicado e texto legível
- [ ] Todas as cores vêm de variáveis (nenhuma cor fixa fora de `:root`)
- [ ] Bloco do tema claro existe (mesmo que ainda sem uso)

---

## Etapa 4 — Layout da calculadora (display + grid de teclas)

**Status:** ⬜ Pendente

**Objetivo:** Dar forma à calculadora.

**Prompt:**

```
Estilize a calculadora no css/style.css:

.calculator:
- width: min(100%, 380px); padding com var(--gap); border-radius; sombra; fundo var(--surface).

.display:
- Fundo var(--display-bg), border-radius, padding, min-height ~ 120px,
  alinhado à direita e embaixo (flex, justify-content flex-end, flex-direction column).
- .display__previous: fonte pequena, cor --text-muted, altura mínima para não "pular".
- .display__current: fonte grande (clamp(2rem, 8vw, 3.5rem)), font-variant-numeric: tabular-nums,
  overflow-x: auto, white-space: nowrap, sem barra de rolagem visível.

.keys:
- display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--gap).
- .keys__btn--zero com grid-column: span 2.

.keys__btn:
- aspect-ratio: 1 (exceto o zero, que fica retangular), border-radius grande,
  fonte clamp(1.2rem, 5vw, 1.8rem), cor por categoria via variáveis.
- Estados: :hover (brilho leve), :active (transform: scale(0.95)), :focus-visible (outline visível de 3px).
- transition curta (100ms) em transform e filter.
```

**Checklist de aceite:**
- [ ] Grid de 4 colunas, com o botão 0 ocupando 2
- [ ] Botões com cores diferentes por tipo
- [ ] Efeito de pressionar visível ao clicar
- [ ] Navegação por Tab mostra o foco claramente

---

## Etapa 5 — Responsividade mobile-first

**Status:** ⬜ Pendente

**Objetivo:** Garantir que funciona bem no celular, tablet e desktop.

**Prompt:**

```
Refine o CSS para ser realmente mobile-first:

1. Base (celular, a partir de 320px): a calculadora ocupa a tela toda de forma confortável.
   - Em telas até 480px: .calculator com width: 100%; min-height: 100dvh;
     border-radius: 0; sem sombra; teclas esticando para preencher a altura
     (use grid-template-rows: auto 1fr no container e .keys com grid-auto-rows: 1fr).
   - Respeitar áreas seguras do iPhone: padding com env(safe-area-inset-bottom/top).
2. Tablet e desktop (@media (min-width: 481px)): calculadora centralizada, largura máxima 380px,
   bordas arredondadas, sombra.
3. Modo paisagem em celular (@media (orientation: landscape) and (max-height: 500px)):
   reduzir altura do display e das teclas para tudo caber sem rolagem.
4. Alvos de toque: nenhuma tecla menor que 48x48px.
5. Respeitar preferências do usuário:
   - @media (prefers-reduced-motion: reduce): remover transições.
   - @media (prefers-color-scheme: light): usar o tema claro por padrão se não houver escolha salva.

Use unidades relativas (rem, %, dvh, clamp) em vez de px fixos sempre que possível.
Explique em comentários o que cada media query faz.
```

**Checklist de aceite (testar no DevTools → modo dispositivo):**
- [ ] iPhone SE (375x667): tudo visível sem rolagem
- [ ] Galaxy S20 / Pixel (~ 360-412 px): teclas grandes e confortáveis
- [ ] Rotação para paisagem: sem rolagem e sem sobreposição
- [ ] Desktop: calculadora centralizada com largura máxima

---

## Etapa 6 — Lógica JavaScript: estado e operações básicas

**Status:** ⬜ Pendente

**Objetivo:** Fazer a calculadora calcular.

**Prompt:**

```
No js/script.js, implemente a lógica da calculadora:

1. Selecione os elementos do DOM (display atual, display anterior, container das teclas).
2. Crie um objeto de estado:
   const state = {
     current: "0",        // string do número sendo digitado
     previous: null,      // string do primeiro operando
     operator: null,      // "add" | "subtract" | "multiply" | "divide"
     overwrite: false     // true logo após "=" para começar novo número
   };
3. Use event delegation: UM listener de "click" em .keys que lê data-number, data-operator,
   data-action do botão clicado (closest("button")).
4. Funções separadas e pequenas:
   - inputNumber(digit)
   - inputDecimal()
   - chooseOperator(op)
   - calculate()  → retorna o resultado como número
   - clearAll(), deleteLast()
   - updateDisplay()  → mostra current e, em previous, algo como "12 +"
5. Regras:
   - Não permitir zeros à esquerda ("007" vira "7").
   - Apenas um separador decimal por número.
   - Ao escolher um operador com operação pendente, calcular antes de encadear (12 + 3 × ...).
   - Exibir o decimal com vírgula (formato pt-BR), mas calcular internamente com ponto.
6. NÃO use eval() nem new Function().
```

**Checklist de aceite:**
- [ ] `2 + 3 =` → 5
- [ ] `12 × 4 − 8 =` → 40 (encadeamento correto)
- [ ] `0,1 + 0,2 =` → 0,3 (sem 0,30000000000000004)
- [ ] `AC` zera tudo; `⌫` apaga um dígito por vez

---

## Etapa 7 — Lógica JavaScript: casos especiais e erros

**Status:** ⬜ Pendente

**Objetivo:** Tornar a calculadora robusta.

**Prompt:**

```
Evolua o js/script.js tratando os casos especiais:

1. Divisão por zero: mostrar "Não é possível dividir por zero", bloquear as demais teclas
   até o usuário apertar AC (ou ⌫).
2. Precisão de ponto flutuante: arredondar o resultado com
   Number(resultado.toPrecision(12)) e remover zeros desnecessários.
3. Números muito grandes/pequenos: usar notação científica quando passar de 12 dígitos
   (ex.: 1,2345e+15).
4. Limite de dígitos digitados: no máximo 12 dígitos no número atual.
5. Porcentagem (%): se não há operação pendente, divide o valor atual por 100;
   se há (ex.: 200 + 10 %), interpreta como 10% de 200 → 200 + 20.
6. Inverter sinal (±): alterna entre positivo e negativo; "0" não ganha sinal.
7. Pressionar "=" repetidas vezes repete a última operação (ex.: 2 + 3 = = = → 5, 8, 11).
8. Pressionar um operador logo após outro operador troca o operador (não calcula).
9. Formatar o número no display com separador de milhar (Intl.NumberFormat("pt-BR")),
   sem quebrar a digitação de decimais (ex.: "1.234,5" enquanto digita "1234,5").

Escreva também, no final do arquivo, um bloco de comentário com 10 casos de teste manuais
(entrada → resultado esperado).
```

**Checklist de aceite:**
- [ ] `5 ÷ 0 =` mostra a mensagem de erro e trava até `AC`
- [ ] `200 + 10 %` → 220
- [ ] `2 + 3 = = =` → 11
- [ ] `1234567 ×  1000 =` formata com separadores ou notação científica sem estourar o display

---

## Etapa 8 — Suporte a teclado físico

**Status:** ⬜ Pendente

**Objetivo:** Permitir uso no desktop e com teclados Bluetooth.

**Prompt:**

```
Adicione suporte ao teclado no js/script.js com um listener "keydown" no document:

- 0-9 → números; "," ou "." → decimal
- + - * / → operadores (* = ×, / = ÷; chame event.preventDefault() no "/" para evitar a busca rápida do Firefox)
- Enter ou "=" → igual
- Backspace → apagar; Escape ou Delete → AC
- "%" → porcentagem

Extras:
- Ao pressionar uma tecla, aplicar uma classe .is-pressed no botão correspondente por ~120ms
  (feedback visual), criando o respectivo CSS.
- Ignorar o evento quando event.ctrlKey, event.metaKey ou event.altKey estiverem ativos
  (não bloquear Ctrl+C, Ctrl+R etc.).
- Reaproveite as MESMAS funções da Etapa 6 (não duplicar lógica).
```

**Checklist de aceite:**
- [ ] Digitar `12+3` e `Enter` mostra 15
- [ ] Botão correspondente "acende" ao usar o teclado
- [ ] `Ctrl+R` continua recarregando a página

---

## Etapa 9 — Histórico e tema claro/escuro (extra)

**Status:** ⬜ Pendente

**Objetivo:** Adicionar recursos que melhoram a experiência.

**Prompt:**

```
Implemente dois recursos extras, sem quebrar o que existe:

A) Alternância de tema:
- Adicione um botão no topo da calculadora (ícone ☀️/🌙, aria-label "Alternar tema").
- Alterne data-theme="light"|"dark" no <html>.
- Salve a escolha em localStorage (chave "calc-theme") e leia ao carregar.
- Se não houver escolha salva, respeite prefers-color-scheme.
- Atualize <meta name="theme-color"> conforme o tema.

B) Histórico:
- Guarde as últimas 10 operações (ex.: "12 × 4 = 48") em um array e em localStorage ("calc-history").
- Botão "Histórico" abre um painel (<dialog> ou drawer) listando-as, mais recente primeiro.
- Clicar em um item coloca o resultado no display atual.
- Botão "Limpar histórico".
- Painel deve ocupar a tela toda no celular e ser um popover lateral no desktop.
- Fechar com Esc e com botão "Fechar" (com foco gerenciado).
```

**Checklist de aceite:**
- [ ] Tema persiste após recarregar a página
- [ ] Histórico persiste e limita em 10 itens
- [ ] Painel utilizável com o polegar no celular

---

## Etapa 10 — Acessibilidade e experiência no celular

**Status:** ⬜ Pendente

**Objetivo:** Polir detalhes de uso real.

**Prompt:**

```
Faça uma passada de acessibilidade e UX mobile:

1. Leitores de tela:
   - O resultado deve ser anunciado (aria-live="polite" já no <output>).
   - Botões com aria-label em português claro ("Mais", "Menos", "Multiplicar", "Dividir", "Vírgula").
2. Contraste: verificar se todas as combinações texto/fundo têm razão mínima 4.5:1 (WCAG AA)
   nos temas claro e escuro; ajuste as variáveis se necessário e liste os pares testados.
3. Feedback tátil: chamar navigator.vibrate(10) ao tocar em teclas, se suportado
   (com checagem de feature e respeitando prefers-reduced-motion).
4. Impedir seleção de texto acidental nas teclas: user-select: none.
5. Impedir o "pull-to-refresh" e o bounce enquanto se usa a calculadora:
   overscroll-behavior: none no body.
6. Copiar resultado: toque longo (ou clique duplo) no display copia o valor via navigator.clipboard
   e mostra um aviso "Copiado!" por 1,5s (role="status").
7. Garantir que a ordem do Tab seja lógica e que o foco nunca se perca.
```

**Checklist de aceite:**
- [ ] Teste com leitor de tela (TalkBack/VoiceOver ou NVDA) anuncia as teclas e o resultado
- [ ] Lighthouse → Accessibility ≥ 95
- [ ] Copiar resultado funciona em HTTPS ou `localhost`

---

## Etapa 11 — Testes manuais e revisão de código

**Status:** ⬜ Pendente

**Objetivo:** Validar tudo antes de publicar.

**Prompt:**

```
Faça uma revisão completa do projeto em c:\dev\calculadora:

1. Leia index.html, style.css e script.js e liste:
   - bugs potenciais, código duplicado, funções grandes demais, variáveis não usadas;
   - problemas de responsividade em 320px, 375px, 412px, 768px, 1024px e 1440px.
2. Crie um arquivo TESTES.md com uma tabela de pelo menos 25 casos de teste manuais
   (entrada | resultado esperado | resultado obtido | status), cobrindo:
   operações básicas, encadeamento, decimais, porcentagem, sinal, divisão por zero,
   "=" repetido, limites de dígitos, teclado físico, tema e histórico.
3. Aplique as correções necessárias, mantendo as mudanças pequenas e explicando cada uma.
4. Rode uma checagem de formatação consistente (indentação de 2 espaços, aspas duplas,
   ponto e vírgula em JS).
5. Atualize o README.md com: recursos, como usar, atalhos de teclado, estrutura de pastas
   e capturas de tela (placeholder).
```

**Checklist de aceite:**
- [ ] Todos os casos de `TESTES.md` com status "OK"
- [ ] Console do navegador sem erros ou avisos
- [ ] Testado em pelo menos 2 navegadores e em 1 celular real (ou emulador)

---

## Etapa 12 — PWA e publicação (extra)

**Status:** ⬜ Pendente

**Objetivo:** Instalar a calculadora na tela inicial do celular e publicar online.

**Prompt:**

```
Transforme a calculadora em um PWA simples e prepare a publicação:

1. Crie manifest.webmanifest com name, short_name "Calc", start_url "./", display "standalone",
   background_color, theme_color, e ícones 192x192 e 512x512 (gere ícones PNG simples na pasta icons/).
2. Crie service-worker.js com cache-first para index.html, css/style.css, js/script.js,
   manifest e ícones (versão de cache "calc-v1"), limpando caches antigos no evento activate.
3. Registre o service worker no script.js (somente se "serviceWorker" in navigator).
4. Adicione no <head>: link rel="manifest", meta theme-color, apple-touch-icon e
   meta apple-mobile-web-app-capable.
5. Verifique no DevTools → Application que o app é instalável e funciona offline.
6. Gere instruções no README.md para publicar de graça no GitHub Pages ou Netlify
   (passo a passo), lembrando que o service worker exige HTTPS.
```

**Checklist de aceite:**
- [ ] Lighthouse → PWA: instalável
- [ ] Funciona com o modo avião ligado após o primeiro carregamento
- [ ] "Adicionar à tela inicial" abre em tela cheia, sem barra do navegador

---

## Estrutura final esperada

```
calculadora/
├── index.html
├── manifest.webmanifest
├── service-worker.js
├── README.md
├── TESTES.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

## Registro de decisões e observações

| Data | Etapa | Observação |
|---|---|---|
| 24/11/2026 | — | Documento criado. Projeto iniciado. |
| 24/11/2026 | 1-12 | Projeto implementado. ⌫ ficou na barra superior (o grid 4x5 não tem espaço). % mostra 20 em 200+10% e o = dá 220. Etapas 11/12 aguardam teste em navegadores/celular reais e Lighthouse. |
| 24/11/2026 | 1-12 | Projeto implementado. ⌫ ficou na barra superior (o grid 4x5 não tem espaço). % mostra 20 em 200+10% e o = dá 220. Etapas 11/12 aguardam teste em navegadores/celular reais e Lighthouse. |
