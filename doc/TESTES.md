# Testes manuais

Resultados dos casos de lógica obtidos executando o `script.js` real no Edge (eventos de teclado). Casos visuais/de dispositivo ficam como **Pendente** para validação manual.

| # | Entrada | Esperado | Obtido | Status |
|---|---|---|---|---|
| 1 | `2 + 3 =` | 5 | 5 | OK |
| 2 | `12 × 4 − 8 =` | 40 | 40 | OK |
| 3 | `0,1 + 0,2 =` | 0,3 | 0,3 | OK |
| 4 | `5 ÷ 0 =` | Mensagem de erro | Não é possível dividir por zero | OK |
| 5 | `5 ÷ 0 =` e depois `3` | Continua travado | Continua travado | OK |
| 6 | `200 + 10 % =` | 220 | 220 (o % mostra 20) | OK |
| 7 | `2 + 3 = = =` | 11 | 11 | OK |
| 8 | `7 + × 2 =` | 14 | 14 | OK |
| 9 | `0 0 7` | 7 | 7 | OK |
| 10 | `1234567 × 1000 =` | 1.234.567.000 | 1.234.567.000 | OK |
| 11 | 14 dígitos | Limite de 12 | 999.999.999.999 | OK |
| 12 | `1234,5` | 1.234,5 | 1.234,5 | OK |
| 13 | `10000000 × 1000000 =` | Notação científica | 1e+13 | OK |
| 14 | `123 ⌫` | 12 | 12 | OK |
| 15 | `50 %` | 0,5 | 0,5 | OK |
| 16 | `12 + 3 × 2 =` | 30 | 30 | OK |
| 17 | `Enter` como igual (`12+3`) | 15 | OK via teclado | OK |
| 18 | `Ctrl+R` recarrega | Não bloqueado | Código ignora Ctrl/Meta/Alt | Pendente |
| 19 | `0 ±` | 0 sem sinal | Código ignora | Pendente |
| 20 | `9 ±` | -9 | — | Pendente |
| 21 | Tema persiste ao recarregar | Persiste | — | Pendente |
| 22 | Histórico limita a 10 | 10 itens | — | Pendente |
| 23 | Clicar item do histórico | Valor no display | — | Pendente |
| 24 | Esc fecha o histórico | Fecha, foco volta ao botão | — | Pendente |
| 25 | iPhone SE 375×667 | Sem rolagem | — | Pendente |
| 26 | Paisagem celular | Sem rolagem | Layout em 2 colunas verificado em 667×375 | OK |
| 27 | Desktop 1024 | Centralizada, 380px | Verificado | OK |

## Contraste (WCAG AA ≥ 4.5:1)

| Par | Escuro | Claro |
|---|---|---|
| Texto / display | 19,67 | 16,89 |
| Texto secundário / display | 7,68 | 6,61 |
| Tecla número | 14,10 | 14,89 |
| Tecla ação | 8,78 | 10,89 |
| Operador (preto sobre laranja) | 10,22 | 10,22 |
| Texto / superfície | 17,01 | 18,88 |

## Skins de cores

| # | Teste | Esperado | Status |
|---|---|---|---|
| 28 | Botão 🎨 abre o seletor | Diálogo "Cores" com 6 opções, foco na skin atual | Pendente |
| 29 | Escolher uma skin | Cores mudam na hora (prévia ao vivo) | Pendente |
| 30 | Recarregar a página | Skin escolhida persiste, sem "piscar" o laranja | Pendente |
| 31 | Alternar tema com skin ativa | Skin troca para a sua versão clara/escura | Pendente |
| 32 | Setas no seletor / Esc | Setas trocam a skin; Esc fecha e o foco volta ao 🎨 | Pendente |
| 33 | Digitar números com o seletor aberto | Calculadora não recebe as teclas | Pendente |

### Contraste das skins (WCAG AA ≥ 4.5:1)

Calculado a partir das cores do `style.css`. Formato: escuro / claro.

| Skin | Texto / display | Secundário / display | Tecla número | Tecla ação | Operador |
|---|---|---|---|---|---|
| Clássico | 19,67 / 16,89 | 7,68 / 6,61 | 14,10 / 14,89 | 8,78 / 10,89 | 10,22 / 10,22 |
| Oceano | 19,09 / 16,93 | 7,45 / 6,63 | 14,46 / 14,98 | 10,45 / 11,46 | 6,77 / 5,41 |
| Menta | 19,26 / 17,16 | 7,52 / 6,72 | 14,68 / 15,35 | 10,43 / 12,13 | 8,50 / 5,07 |
| Uva | 19,80 / 16,81 | 7,73 / 6,58 | 16,04 / 14,74 | 12,36 / 10,93 | 5,56 / 7,11 |
| Sakura | 19,62 / 16,97 | 7,65 / 6,64 | 15,21 / 14,95 | 11,59 / 11,55 | 7,08 / 5,87 |
| Grafite | 21,00 / 17,32 | 8,19 / 6,78 | 15,13 / 15,70 | 11,37 / 12,12 | 19,26 / 17,40 |
