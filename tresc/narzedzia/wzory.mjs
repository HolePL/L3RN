// Zamiana czytelnego zapisu wzorów (Unicode) na LaTeX dla KaTeX.
// Zasada w bazie wiedzy: wzór stoi w `backtickach` (w tekście) albo w bloku ```wzor (osobna linia).
// Ułamek zapisujemy jako  A / B , gdzie A i B to jeden "atom" (np. 2a, −b, x₁) albo grupa w nawiasie.
// Nawiasy otaczające licznik lub mianownik znikają, bo zastępuje je kreska ułamkowa:
//   p = −b / (2a)              ->  p = \frac{-b}{2a}
//   x₁ = (−b − √Δ) / (2a)      ->  x_{1} = \frac{-b - \sqrt{\Delta}}{2a}
// Gdy licznik lub mianownik ma spację (np. sin α), bierzemy go w nawias: (sin α) / (cos α).
// Gdy ukośnik ma zostać ukośnikiem (np. "km/h"), piszemy go bez spacji: tylko " / " ze spacjami jest ułamkiem.

const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', 'ⁿ': 'n', 'ˣ': 'x', '⁻': '-' };
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n' };
const SYM = {
  '−': '-', '·': ' \\cdot ', '×': ' \\times ', '≤': ' \\le ', '≥': ' \\ge ', '≠': ' \\neq ', '∈': ' \\in ', '∉': ' \\notin ',
  '∞': '\\infty ', 'Δ': '\\Delta ', 'α': '\\alpha ', 'β': '\\beta ', 'γ': '\\gamma ', 'π': '\\pi ', '°': '^{\\circ}',
  '≈': ' \\approx ', '±': ' \\pm ', '∓': ' \\mp ', '⇒': ' \\Rightarrow ', '⇔': ' \\Leftrightarrow ', '∪': ' \\cup ', '∩': ' \\cap ', '…': '\\ldots ', '½': '\\frac{1}{2}', '¼': '\\frac{1}{4}',
};
const ATOM = /[0-9A-Za-zΔαβγπ.'⁰¹²³⁴⁵⁶⁷⁸⁹ⁿˣ⁻₀₁₂₃₄₅₆₇₈₉ₙ√]/;

function matchParen(s, i, dir) { // i wskazuje na nawias; zwraca indeks pary
  const open = dir > 0 ? '(' : ')', close = dir > 0 ? ')' : '(';
  let depth = 0;
  for (let j = i; j >= 0 && j < s.length; j += dir) {
    if (s[j] === open) depth++;
    else if (s[j] === close && --depth === 0) return j;
  }
  return -1;
}

// prawy kraniec licznika / lewy kraniec mianownika
function grabLeft(s, end) { // s[end] to ostatni znak licznika
  if (s[end] === ')' || (/[²³⁰¹⁴-⁹]/.test(s[end]) && s[end - 1] === ')')) {
    const close = s[end] === ')' ? end : end - 1;
    const open = matchParen(s, close, -1);
    if (open < 0) return null;
    let start = open;
    if (s[start - 1] === '√') start--;
    if (s[start - 1] === '−' && (start - 1 === 0 || /[\s(=]/.test(s[start - 2]))) start--;
    return { start, inner: s[end] === ')' && start === open ? s.slice(open + 1, close) : s.slice(start, end + 1) };
  }
  let start = end;
  while (start > 0 && (ATOM.test(s[start - 1]) || (s[start - 1] === ',' && /\d/.test(s[start - 2] || '') && /\d/.test(s[start])))) start--;
  if (start > 0 && s[start - 1] === '−' && (start - 1 === 0 || /[\s(=]/.test(s[start - 2]))) start--;
  return start <= end ? { start, inner: s.slice(start, end + 1) } : null;
}
function grabRight(s, begin) {
  let b = begin;
  let prefix = '';
  if (s[b] === '−') { prefix = '−'; b++; }
  if (s[b] === '(') {
    const close = matchParen(s, b, 1);
    if (close < 0) return null;
    let end = close;
    while (end + 1 < s.length && /[²³⁰¹⁴-⁹]/.test(s[end + 1])) end++;
    const inner = end === close && !prefix ? s.slice(b + 1, close) : prefix + s.slice(b, end + 1);
    return { end, inner };
  }
  let end = b;
  while (end < s.length && (ATOM.test(s[end]) || (s[end] === ',' && /\d/.test(s[end - 1] || '') && /\d/.test(s[end + 1] || '')))) end++;
  return end > b ? { end: end - 1, inner: prefix + s.slice(b, end) } : null;
}

function fractions(s) {
  for (let guard = 0; guard < 50; guard++) {
    const i = s.indexOf(' / ');
    if (i < 0) break;
    const L = grabLeft(s, i - 1), R = grabRight(s, i + 3);
    if (!L || !R) { s = s.slice(0, i) + ' ∕ ' + s.slice(i + 3); continue; } // zostaw ukośnik
    s = s.slice(0, L.start) + '⟦' + fractions(L.inner) + '⟧⟪' + fractions(R.inner) + '⟫' + s.slice(R.end + 1);
  }
  return s;
}

function sqrt(s) {
  return s.replace(/√(\([^()]*\)|[0-9A-Za-zΔ]+)/g, (_, x) => '√{' + (x.startsWith('(') ? x.slice(1, -1) : x) + '}');
}

export function toLatex(src) {
  let s = src.trim().replace(/ {2,}/g, ' ⁂ ');
  s = fractions(s);
  s = sqrt(s);
  let out = '';
  for (let k = 0; k < s.length; k++) {
    const c = s[k];
    if (c in SUP) { let t = ''; while (s[k] in SUP) t += SUP[s[k++]]; k--; out += '^{' + t + '}'; }
    else if (c in SUB) { let t = ''; while (s[k] in SUB) t += SUB[s[k++]]; k--; out += '_{' + t + '}'; }
    else if (c === '⟦') out += '\\frac{';
    else if (c === '⟧') out += '}';
    else if (c === '⟪') out += '{';
    else if (c === '⟫') out += '}';
    else if (c === '√') out += '\\sqrt';
    else if (c === '∕') out += '/';
    else if (c === '⁂') out += '\\quad ';
    else if (c in SYM) out += SYM[c];
    else out += c;
  }
  out = out.replace(/(?<![\\a-zA-Z])(sin|cos)(?![a-zA-Z])/g, '\\$1').replace(/(?<![\\a-zA-Z])tg(?![a-zA-Z])/g, '\\operatorname{tg}').replace(/(?<![\\a-zA-Z])log/g, '\\log');
  // słowa (3+ litery, poza nazwami funkcji) jako zwykły tekst, np. "gdy"
  out = out.replace(/(?<![\\a-zA-Z{])([a-ząćęłńóśźż]{3,})(?![a-zA-Z])/g, (w) => ['sin', 'cos', 'log'].includes(w) ? w : '\\text{' + w + '}\\ ');
  out = out.replace(/,(?=\d)/g, '{,}');
  return out.replace(/\s+/g, ' ').trim();
}

// test: node wzory.mjs
if (typeof process !== "undefined" && import.meta.url === `file://${process.argv[1]}`) {
  const cases = [
    ['p = −b / (2a)', 'p = \\frac{-b}{2a}'],
    ['q = −Δ / (4a)', 'q = \\frac{-\\Delta }{4a}'],
    ['x₁ = (−b − √Δ) / (2a)', 'x_{1} = \\frac{-b - \\sqrt{\\Delta }}{2a}'],
    ['x₁ + x₂ = −b / a', 'x_{1} + x_{2} = \\frac{-b}{a}'],
    ['p = (x₁ + x₂) / 2', 'p = \\frac{x_{1} + x_{2}}{2}'],
    ['Δ = b² − 4ac', '\\Delta = b^{2} - 4ac'],
    ['f(x) = a(x − p)² + q', 'f(x) = a(x - p)^{2} + q'],
    ['p = −4 / (2 · (−1)) = 2', 'p = \\frac{-4}{2 \\cdot (-1)} = 2'],
    ['P = ½ · a · b · sin γ', 'P = \\frac{1}{2} \\cdot a \\cdot b \\cdot \\sin \\gamma'],
    ['tg α = (sin α) / (cos α)', '\\operatorname{tg} \\alpha = \\frac{\\sin \\alpha }{\\cos \\alpha }'],
    ['v = 60 km/h', 'v = 60 km/h'],
    ['x₁ + x₂ = −b / a,   x₁ · x₂ = c / a', 'x_{1} + x_{2} = \\frac{-b}{a}, \\quad x_{1} \\cdot x_{2} = \\frac{c}{a}'],
    ['t = (−10 ± 11,18) / (−10)', 't = \\frac{-10 \\pm 11{,}18}{-10}'],
  ];
  let ok = 0;
  for (const [a, e] of cases) {
    const r = toLatex(a);
    const pass = r === e;
    ok += pass;
    console.log(pass ? 'OK  ' : 'ŹLE ', a, '  ->  ', r, pass ? '' : '   (oczekiwane: ' + e + ')');
  }
  console.log(`${ok}/${cases.length}`);
}
