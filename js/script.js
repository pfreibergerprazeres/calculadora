/* ==========================================================================
   Calculadora — lógica
   Sem eval() e sem new Function(). Números internos usam ponto decimal;
   o display mostra vírgula (pt-BR).
   ========================================================================== */

"use strict";

(() => {
  // ---------- Constantes ----------
  const MAX_DIGITS = 12;
  const HISTORY_LIMIT = 10;
  const ERROR_DIV_ZERO = "Não é possível dividir por zero";
  const SYMBOLS = { add: "+", subtract: "−", multiply: "×", divide: "÷" };
  const THEME_KEY = "calc-theme";
  const HISTORY_KEY = "calc-history";
  const SKIN_KEY = "calc-skin";
  const SKINS = ["classico", "oceano", "menta", "uva", "sakura", "grafite"];
  const DEFAULT_SKIN = "classico";

  // ---------- Elementos do DOM ----------
  const displayBox = document.getElementById("display");
  const currentEl = displayBox.querySelector(".display__current");
  const previousEl = displayBox.querySelector(".display__previous");
  const calculator = document.querySelector(".calculator");
  const keysEl = document.querySelector(".keys");
  const toolbarEl = document.querySelector(".toolbar");
  const toastEl = document.querySelector(".toast");

  const themeBtn = document.getElementById("theme-toggle");
  const historyDialog = document.getElementById("history");
  const historyOpenBtn = document.getElementById("history-open");
  const historyCloseBtn = document.getElementById("history-close");
  const historyClearBtn = document.getElementById("history-clear");
  const historyList = document.getElementById("history-list");
  const historyEmpty = document.getElementById("history-empty");

  const skinsDialog = document.getElementById("skins");
  const skinsOpenBtn = document.getElementById("skins-open");
  const skinsCloseBtn = document.getElementById("skins-close");
  const skinsList = document.getElementById("skins-list");

  const numberFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 20 });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---------- Estado ----------
  const state = {
    current: "0",          // número sendo digitado (string, ponto decimal)
    previous: null,        // primeiro operando (string)
    operator: null,        // "add" | "subtract" | "multiply" | "divide"
    overwrite: false,      // true logo após "=": próximo dígito começa novo número
    awaitingOperand: false,// true logo após escolher operador
    error: false,          // true após divisão por zero
    lastExpression: "",    // texto da linha de cima após "="
    repeat: null           // { operator, operand } para "=" repetido
  };

  let history = [];

  // ---------- Utilidades de número ----------

  /** Converte número em string interna, arredondada e sem zeros inúteis. */
  function numberToString(value) {
    const rounded = Number(value.toPrecision(12));
    if (rounded === 0) return "0";
    const abs = Math.abs(rounded);
    if (abs >= 1e12 || abs < 1e-6) return rounded.toExponential();
    return String(rounded);
  }

  /** Formata string interna para exibição (milhar com ponto, decimal com vírgula). */
  function formatForDisplay(text) {
    if (text.includes("e")) return text.replace(".", ",");
    const negative = text.startsWith("-");
    const body = negative ? text.slice(1) : text;
    const [integer, decimal] = body.split(".");
    let result = numberFormat.format(Number(integer));
    if (decimal !== undefined) result += "," + decimal;
    return (negative ? "-" : "") + result;
  }

  function countDigits(text) {
    return text.replace(/[^0-9]/g, "").length;
  }

  function compute(a, b, operator) {
    switch (operator) {
      case "add": return a + b;
      case "subtract": return a - b;
      case "multiply": return a * b;
      case "divide": return b === 0 ? null : a / b; // null = divisão por zero
      default: return b;
    }
  }

  // ---------- Display ----------
  function updateDisplay() {
    displayBox.classList.toggle("display--error", state.error);
    if (state.error) {
      currentEl.textContent = ERROR_DIV_ZERO;
      previousEl.textContent = state.lastExpression;
      return;
    }
    currentEl.textContent = formatForDisplay(state.current);
    if (state.operator) {
      previousEl.textContent = formatForDisplay(state.previous) + " " + SYMBOLS[state.operator];
    } else {
      previousEl.textContent = state.lastExpression;
    }
  }

  // ---------- Operações ----------
  function resetPending() {
    state.previous = null;
    state.operator = null;
    state.awaitingOperand = false;
  }

  function inputNumber(digit) {
    if (state.error) return;
    if (state.overwrite || state.awaitingOperand) {
      if (state.overwrite) {
        resetPending();
        state.lastExpression = "";
        state.repeat = null;
      }
      state.current = digit;
      state.overwrite = false;
      state.awaitingOperand = false;
    } else if (state.current === "0") {
      state.current = digit;                 // sem zeros à esquerda
    } else if (state.current === "-0") {
      state.current = "-" + digit;
    } else if (countDigits(state.current) < MAX_DIGITS) {
      state.current += digit;
    }
    updateDisplay();
  }

  function inputDecimal() {
    if (state.error) return;
    if (state.overwrite || state.awaitingOperand) {
      if (state.overwrite) {
        resetPending();
        state.lastExpression = "";
        state.repeat = null;
      }
      state.current = "0.";
      state.overwrite = false;
      state.awaitingOperand = false;
    } else if (!state.current.includes(".") && countDigits(state.current) < MAX_DIGITS) {
      state.current += ".";
    }
    updateDisplay();
  }

  function setError() {
    state.error = true;
    state.current = "0";
    resetPending();
    state.overwrite = false;
    state.repeat = null;
  }

  function chooseOperator(operator) {
    if (state.error) return;
    state.lastExpression = "";
    state.repeat = null;

    if (state.operator && state.awaitingOperand) {
      state.operator = operator;             // operador seguido de operador: só troca
    } else if (state.operator) {
      const result = compute(Number(state.previous), Number(state.current), state.operator);
      if (result === null) {
        setError();
        updateDisplay();
        return;
      }
      state.previous = numberToString(result); // encadeia: 12 + 3 × ...
      state.current = state.previous;
      state.operator = operator;
      state.awaitingOperand = true;
    } else {
      state.previous = state.current;
      state.operator = operator;
      state.awaitingOperand = true;
    }
    state.overwrite = false;
    updateDisplay();
  }

  /** Executa "=" e devolve o resultado (ou null se nada a calcular). */
  function calculate() {
    if (state.error) return null;

    let a;
    let b;
    let operator;
    if (state.operator) {
      a = Number(state.previous);
      b = Number(state.current);
      operator = state.operator;
    } else if (state.repeat) {
      a = Number(state.current);
      b = state.repeat.operand;
      operator = state.repeat.operator;
    } else {
      return null;
    }

    const result = compute(a, b, operator);
    const expression = formatForDisplay(numberToString(a)) + " " + SYMBOLS[operator] +
      " " + formatForDisplay(numberToString(b));

    if (result === null) {
      state.lastExpression = expression + " =";
      setError();
      updateDisplay();
      return null;
    }

    const resultText = numberToString(result);
    state.repeat = { operator, operand: b };
    state.lastExpression = expression + " =";
    state.current = resultText;
    resetPending();
    state.overwrite = true;
    addHistory(expression + " = " + formatForDisplay(resultText), resultText);
    updateDisplay();
    return result;
  }

  function clearAll() {
    state.current = "0";
    state.error = false;
    state.overwrite = false;
    state.lastExpression = "";
    state.repeat = null;
    resetPending();
    updateDisplay();
  }

  function deleteLast() {
    if (state.error) {
      clearAll();
      return;
    }
    if (state.overwrite || state.awaitingOperand) return;
    state.current = state.current.slice(0, -1);
    if (state.current === "" || state.current === "-") state.current = "0";
    updateDisplay();
  }

  function percent() {
    if (state.error) return;
    const value = Number(state.current);
    let result;
    if (state.operator && !state.awaitingOperand) {
      const base = Number(state.previous);
      // 200 + 10 % -> 10% de 200 = 20 ; 200 × 10 % -> 0,1
      result = (state.operator === "add" || state.operator === "subtract")
        ? base * value / 100
        : value / 100;
    } else {
      result = value / 100;
    }
    state.current = numberToString(result);
    if (!state.operator) state.overwrite = true;
    updateDisplay();
  }

  function toggleSign() {
    if (state.error) return;
    if (state.awaitingOperand) {
      state.current = "-0";
      state.awaitingOperand = false;
    } else if (state.current === "0") {
      return;                                // "0" não ganha sinal
    } else {
      state.current = state.current.startsWith("-") ? state.current.slice(1) : "-" + state.current;
    }
    updateDisplay();
  }

  // ---------- Entrada (cliques e teclado usam o mesmo caminho) ----------
  function handleButton(button) {
    const { number, operator, action } = button.dataset;
    if (number !== undefined) return inputNumber(number);
    if (operator) return chooseOperator(operator);
    switch (action) {
      case "decimal": return inputDecimal();
      case "equals": return void calculate();
      case "clear": return clearAll();
      case "delete": return deleteLast();
      case "percent": return percent();
      case "sign": return toggleSign();
      default: return undefined;
    }
  }

  function vibrate() {
    if ("vibrate" in navigator && !reducedMotion.matches) navigator.vibrate(10);
  }

  // Um único listener (delegação). O botão ⌫ está na barra, então ouvimos o container todo.
  calculator.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-number], button[data-operator], button[data-action]");
    if (!button || !calculator.contains(button)) return;
    vibrate();
    handleButton(button);
  });

  // ---------- Teclado físico ----------
  const KEY_SELECTORS = {
    ",": "[data-action='decimal']",
    ".": "[data-action='decimal']",
    "+": "[data-operator='add']",
    "-": "[data-operator='subtract']",
    "*": "[data-operator='multiply']",
    "/": "[data-operator='divide']",
    "Enter": "[data-action='equals']",
    "=": "[data-action='equals']",
    "Backspace": "[data-action='delete']",
    "Escape": "[data-action='clear']",
    "Delete": "[data-action='clear']",
    "%": "[data-action='percent']"
  };

  function flashButton(button) {
    button.classList.add("is-pressed");
    setTimeout(() => button.classList.remove("is-pressed"), 120);
  }

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (historyDialog.open || skinsDialog.open) return;
    if (event.target.closest && event.target.closest(".toolbar__btn:not(.toolbar__btn--delete)")) return;

    let selector = KEY_SELECTORS[event.key];
    if (!selector && /^[0-9]$/.test(event.key)) selector = "[data-number='" + event.key + "']";
    if (!selector) return;

    const button = calculator.querySelector(selector);
    if (!button) return;
    event.preventDefault(); // evita busca rápida do Firefox ("/") e clique duplo no Enter
    flashButton(button);
    handleButton(button);
  });

  // ---------- Copiar resultado ----------
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      toastEl.textContent = "";
    }, 1500);
  }

  async function copyResult() {
    if (state.error) return;
    const text = formatForDisplay(state.current);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copiado!");
    } catch (error) {
      showToast("Não foi possível copiar");
    }
  }

  displayBox.addEventListener("dblclick", copyResult);

  let pressTimer = null;
  displayBox.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return; // no mouse vale o clique duplo
    pressTimer = setTimeout(copyResult, 600);   // toque longo
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((name) => {
    displayBox.addEventListener(name, () => clearTimeout(pressTimer));
  });

  // ---------- Tema ----------
  const themeMeta = document.querySelector("meta[name='theme-color']");
  /** A cor da barra do navegador acompanha o fundo atual (tema + skin). */
  function updateThemeColor() {
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    if (themeMeta && bg) themeMeta.setAttribute("content", bg);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.firstElementChild.textContent = theme === "dark" ? "🌙" : "☀️";
    updateThemeColor();
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (error) { /* storage bloqueado */ }
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(saved === "light" || saved === "dark" ? saved : (prefersLight ? "light" : "dark"));
  }

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (error) { /* ignora */ }
  });

  // ---------- Skins de cores ----------
  function applySkin(skin) {
    if (!SKINS.includes(skin)) skin = DEFAULT_SKIN;
    document.documentElement.setAttribute("data-skin", skin);
    const input = skinsList.querySelector("input[value='" + skin + "']");
    if (input) input.checked = true;
    updateThemeColor();
  }

  function initSkin() {
    let saved = null;
    try { saved = localStorage.getItem(SKIN_KEY); } catch (error) { /* storage bloqueado */ }
    applySkin(saved);
  }

  // Trocar a opção já aplica a skin (prévia ao vivo) e salva a escolha
  skinsList.addEventListener("change", (event) => {
    const skin = event.target.value;
    applySkin(skin);
    try { localStorage.setItem(SKIN_KEY, skin); } catch (error) { /* ignora */ }
  });

  skinsOpenBtn.addEventListener("click", () => {
    skinsDialog.showModal();
    const checked = skinsList.querySelector("input:checked");
    (checked || skinsCloseBtn).focus();
  });
  skinsCloseBtn.addEventListener("click", () => skinsDialog.close());
  skinsDialog.addEventListener("close", () => skinsOpenBtn.focus()); // também cobre o Esc

  // ---------- Histórico ----------
  function loadHistory() {
    try {
      const data = JSON.parse(localStorage.getItem(HISTORY_KEY));
      if (Array.isArray(data)) history = data.slice(0, HISTORY_LIMIT);
    } catch (error) {
      history = [];
    }
  }

  function saveHistory() {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (error) { /* ignora */ }
  }

  function addHistory(text, value) {
    history.unshift({ text, value });          // mais recente primeiro
    history = history.slice(0, HISTORY_LIMIT);
    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    historyList.textContent = "";
    history.forEach((entry) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history__item";
      btn.textContent = entry.text;
      btn.dataset.value = entry.value;
      li.appendChild(btn);
      historyList.appendChild(li);
    });
    historyEmpty.hidden = history.length > 0;
    historyClearBtn.disabled = history.length === 0;
  }

  function openHistory() {
    renderHistory();
    historyDialog.showModal();
    historyCloseBtn.focus();
  }

  function closeHistory() {
    historyDialog.close();
    historyOpenBtn.focus();                    // devolve o foco ao botão de origem
  }

  historyOpenBtn.addEventListener("click", openHistory);
  historyCloseBtn.addEventListener("click", closeHistory);
  historyDialog.addEventListener("close", () => historyOpenBtn.focus()); // também cobre o Esc

  historyClearBtn.addEventListener("click", () => {
    history = [];
    saveHistory();
    renderHistory();
    historyCloseBtn.focus();
  });

  historyList.addEventListener("click", (event) => {
    const item = event.target.closest(".history__item");
    if (!item) return;
    state.current = item.dataset.value;        // coloca o resultado no display
    state.error = false;
    state.lastExpression = "";
    state.repeat = null;
    resetPending();
    state.overwrite = true;
    updateDisplay();
    closeHistory();
  });

  // ---------- PWA ----------
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("service-worker.js").catch(() => { /* sem offline */ });
    });
  }

  // ---------- Inicialização ----------
  initTheme();
  initSkin();
  loadHistory();
  renderHistory();
  updateDisplay();

  /* ========================================================================
     CASOS DE TESTE MANUAIS (entrada -> resultado esperado)
     1.  2 + 3 =                 -> 5
     2.  12 × 4 − 8 =            -> 40
     3.  0,1 + 0,2 =             -> 0,3
     4.  5 ÷ 0 =                 -> "Não é possível dividir por zero" (trava até AC/⌫)
     5.  200 + 10 % =            -> 220 (o % mostra 20 e o = soma)
     6.  2 + 3 = = =             -> 5, 8, 11
     7.  7 + × 2 =               -> 14 (o operador é trocado, não calculado)
     8.  0 0 7                   -> 7 (sem zeros à esquerda)
     9.  1234567 × 1000 =        -> 1.234.567.000
     10. 9 ± ; depois 0 ±        -> -9 ; 0 não ganha sinal
     ======================================================================== */
})();
