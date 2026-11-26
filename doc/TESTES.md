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
