// Painel de ajuste: um controle para cada numero do jogo, com dedo ou mouse.
// So aparece com ?ajuste no endereco. NAO vai para a versao publica.
//
// 1. Os numeros do jogo ficam num objeto so, cada um com limite:
//      export const AJUSTES = {
//        gravidade: { valor: 14, min: 5, max: 30, passo: 0.5, nome: 'Peso da queda' },
//        camera:    { valor: 'perto', opcoes: ['perto', 'longe'], nome: 'Camera' },
//        semente: 1,               // sem limite: o painel ignora
//      };
// 2. O jogo le AJUSTES.gravidade.valor a cada quadro. Valor lido uma vez so: ouca o evento 'ajuste'.
// 3. Ligue uma linha, depois de criar os numeros:
//      if (new URLSearchParams(location.search).has('ajuste')) {
//        import('./painel.js').then(m => m.abrirPainel(AJUSTES, 'nome-do-jogo'));
//      }
//
// Adaptado do painel do Claude Code Game Studios, (c) 2026 Donchitos, licenca MIT.

export function abrirPainel(ajustes, jogo = 'jogo') {
  const numero = a => ['valor', 'min', 'max', 'passo'].every(c => Number.isFinite(a[c]));
  const escolha = a => Array.isArray(a.opcoes) && a.opcoes.length > 1 && a.opcoes.includes(a.valor);
  const chaves = Object.keys(ajustes).filter(k => {
    const a = ajustes[k];
    return a && typeof a === 'object' && (numero(a) || escolha(a));
  });
  const original = Object.fromEntries(chaves.map(k => [k, ajustes[k].valor]));
  const guarda = `ajuste:${jogo}:${location.pathname}`;
  const cabe = (k, v) => escolha(ajustes[k])
    ? ajustes[k].opcoes.includes(v)
    : Number.isFinite(v) && v >= ajustes[k].min && v <= ajustes[k].max;
  const avisa = k => dispatchEvent(new CustomEvent('ajuste', { detail: { chave: k, valor: ajustes[k].valor } }));

  // O guardado so vale enquanto o arquivo ainda tem o numero que ele trocou.
  try {
    const salvo = JSON.parse(localStorage.getItem(guarda)) || {};
    for (const k of chaves) {
      const s = salvo[k];
      if (s && s.era === original[k] && cabe(k, s.valor)) { ajustes[k].valor = s.valor; avisa(k); }
    }
  } catch { /* navegador sem memoria: segue com os numeros do arquivo */ }
  const salvar = () => {
    const s = {};
    for (const k of chaves) if (ajustes[k].valor !== original[k]) s[k] = { valor: ajustes[k].valor, era: original[k] };
    try { localStorage.setItem(guarda, JSON.stringify(s)); } catch { /* idem */ }
  };

  const el = (tag, css, texto) => {
    const e = document.createElement(tag);
    e.style.cssText = css;
    if (texto != null) e.textContent = texto;
    return e;
  };
  const LETRA = 'font:15px/1.4 system-ui,sans-serif;color:#fff;';
  const BOTAO = LETRA + 'flex:1;min-height:44px;padding:0 12px;border:1px solid #777;border-radius:8px;background:#2b2b2b;';
  const raiz = el('div', 'position:fixed;z-index:2147483647;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-height:calc(100dvh - 16px)');
  raiz.id = 'painel-ajuste';
  const abre = el('button', BOTAO + 'flex:none;', 'Ajustar');
  const caixa = el('div', LETRA + 'display:none;box-sizing:border-box;width:min(300px,calc(100vw - 16px));overflow:auto;overscroll-behavior:contain;padding:12px;background:rgba(15,15,15,.92);border:1px solid #666;border-radius:12px');
  const mostra = {};

  for (const k of chaves) {
    const a = ajustes[k];
    const linha = el('div', 'margin-bottom:12px');
    const topo = el('div', 'display:flex;justify-content:space-between;gap:12px');
    const valor = el('span', 'color:#9cf;white-space:nowrap');
    topo.append(el('span', '', a.nome || k), valor);
    linha.append(topo);
    let pinta;
    if (escolha(a)) {
      const fila = el('div', 'display:flex;gap:6px;margin-top:6px');
      const botoes = a.opcoes.map(o => {
        const b = el('button', BOTAO, String(o));
        b.onclick = () => { a.valor = o; pinta(); salvar(); avisa(k); b.blur(); };
        fila.append(b);
        return [o, b];
      });
      linha.append(fila);
      pinta = () => botoes.forEach(([o, b]) => { b.style.background = o === a.valor ? '#2f5f9f' : '#2b2b2b'; });
    } else {
      const casas = (String(a.passo).split('.')[1] || '').length;
      const barra = el('input', 'width:100%;height:36px;margin:0');
      Object.assign(barra, { type: 'range', min: a.min, max: a.max, step: a.passo });
      barra.dataset.chave = k;
      barra.setAttribute('aria-label', a.nome || k);
      barra.oninput = () => { a.valor = Number(Number(barra.value).toFixed(casas)); pinta(); salvar(); avisa(k); };
      barra.onpointerup = () => barra.blur(); // as setas voltam para o jogo
      linha.append(barra);
      pinta = () => { barra.value = a.valor; };
    }
    const soBarra = pinta;
    pinta = () => { soBarra(); valor.textContent = a.valor === original[k] ? String(a.valor) : `${a.valor} (era ${original[k]})`; };
    mostra[k] = pinta;
    pinta();
    caixa.append(linha);
  }
  if (!chaves.length) caixa.append(el('p', 'margin:0 0 12px', 'Nenhum número com mínimo, máximo e passo.'));

  const recado = el('p', 'margin:6px 0 0;color:#ccc');
  const texto = el('textarea', LETRA + 'display:none;box-sizing:border-box;width:100%;margin-top:8px;background:#111;border:1px solid #666;border-radius:8px');
  texto.readOnly = true;
  texto.rows = 2;
  const copiar = el('button', BOTAO, 'Copiar');
  const voltar = el('button', BOTAO, 'Voltar tudo');
  copiar.onclick = async () => {
    const mudou = chaves.filter(k => ajustes[k].valor !== original[k]);
    if (!mudou.length) { texto.style.display = 'none'; recado.textContent = 'Nada mudou.'; return; }
    texto.value = [`Ajustei no painel: ${jogo}`, ...mudou.map(k => `${k} ${original[k]} → ${ajustes[k].valor}`)].join('\n');
    texto.style.display = 'block';
    texto.select();
    try { await navigator.clipboard.writeText(texto.value); recado.textContent = 'Copiado. Cole na conversa com o Claude.'; }
    catch { recado.textContent = 'Selecione, copie e cole na conversa com o Claude.'; }
  };
  voltar.onclick = () => {
    for (const k of chaves) { ajustes[k].valor = original[k]; mostra[k](); avisa(k); }
    salvar();
    texto.style.display = 'none';
    recado.textContent = 'Voltou aos números do arquivo.';
  };
  // Os botoes ficam presos embaixo: com o celular deitado, a lista rola e eles continuam a vista.
  const pe = el('div', 'position:sticky;bottom:-12px;margin:0 -12px -12px;padding:10px 12px 12px;background:#0f0f0f');
  const fila = el('div', 'display:flex;gap:8px');
  fila.append(copiar, voltar);
  pe.append(fila, recado, texto);
  caixa.append(pe);
  abre.onclick = () => {
    const aberto = caixa.style.display === 'none';
    caixa.style.display = aberto ? 'block' : 'none';
    abre.textContent = aberto ? 'Fechar' : 'Ajustar';
    abre.blur();
  };
  // Toque e tecla dentro do painel nao chegam ao jogo.
  for (const t of ['pointerdown', 'pointermove', 'pointerup', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'wheel', 'keydown', 'keyup']) {
    raiz.addEventListener(t, e => e.stopPropagation());
  }
  raiz.append(abre, caixa);
  document.body.append(raiz);
}
