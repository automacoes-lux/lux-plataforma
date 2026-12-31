// ═══ SHELL DA PLATAFORMA — navegação + alertas globais ═══════
// Cuida do roteamento entre dashboard e cada ferramenta (iframe).
// Cada ferramenta vive em tools/<nome>.html e é carregada lazy:
// só monta o iframe na primeira vez que o usuário abre.
//
// Também controla os alertas manuais (admin → atendentes):
// - Faz polling em /alertas/pending a cada 60s
// - Quando há alerta novo, mostra pop-up bloqueante
// - Pop-up só some quando atendente clica "Entendi"
// ═══════════════════════════════════════════════════════════════

const TOOLS = {
  figurinhas:        'tools/figurinhas.html',
  musica:            'tools/maestro.html',
  luxmusic:          'tools/luxmusic.html',
  suno:              'tools/suno.html',
  cover:             'tools/cover.html',
  corte:             'tools/corte.html',
  videos:            'tools/videos.html',
  'videos-premium':  'tools/videos-premium.html',
  avatar97:          'tools/avatar97.html',
  'videos-promocional':'tools/videos-promocional.html',
  'personagem-cenas':'tools/personagem-novo.html',   // (07/11) "Personagem Animado" do admin = a tela NOVA (até 3 personagens, gestos); o protótipo de 01/11 (tools/personagem-cenas.html) saiu do menu
  'recado-noel':     'tools/recado-noel.html',      // (05/12) Ajuda do Noel — liberada para todos em 06/12 (Worker lux-noel)
  atendimento:       'tools/atendimento.html',
  'financeiro-atendente': 'tools/financeiro-atendente.html',
  financeiro:        'tools/financeiro.html',
  admin:             'tools/admin.html',
};

// Worker que serve os alertas (mesmo do atendimento)
const ALERTAS_WORKER_URL = 'https://lux-figurinhas.plataformalux.workers.dev';
const ALERTAS_POLL_INTERVAL = 60000; // 60s

// ── NAVEGAÇÃO ──────────────────────────────────────────────
function handleNav(e) {
  const item = e.target.closest('.nav-item');
  if (!item || item.classList.contains('disabled') || item.classList.contains('soon')) {
    e.preventDefault();
    return;
  }
  e.preventDefault();
  const tool = item.dataset.tool;
  if (tool === 'dashboard') showDashboard();
  else loadTool(tool);
  closeSidebar();
}

function showDashboard() {
  hideAll();
  document.getElementById('view-dashboard').style.display = 'block';
  setNav('dashboard');
  lembrarTela('');
  pausarFerramentas(null);   // voltou pro início: nenhuma ferramenta precisa ficar trabalhando
  document.getElementById('mainContent').scrollTo(0, 0);
}

// (03/12, Thiago) "← Voltar" de ferramenta que tem um início próprio (Personagem Animado: a escolha
// Padrão / Natal / Black Friday / Promo). A tela responde por window.luxVoltar(): false = já está no
// início dela e aí sim volta pro Dashboard; qualquer outra resposta = ela mesma cuidou do Voltar.
// Ferramenta sem luxVoltar (ou com erro) segue o Voltar de sempre.
function voltarFerramenta(name) {
  try {
    const f = _toolIframe(name);
    const w = f && f.contentWindow;
    if (w && typeof w.luxVoltar === 'function' && w.luxVoltar() !== false) {
      document.getElementById('mainContent').scrollTo(0, 0);
      return;
    }
  } catch (e) { /* tela de outro endereço ou com erro: Voltar normal */ }
  showDashboard();
}

// ── LEMBRAR A TELA ABERTA (pra F5 não jogar pro Dashboard) ──
// Guarda a ferramenta aberta no endereço da página (ex.: .../#suno).
// Assim, recarregar volta pra mesma tela — e o botão Voltar do
// navegador também passa a andar entre as abas.
function lembrarTela(nome) {
  try {
    const novo = nome ? ('#' + nome) : '#';
    if (location.hash !== novo) history.replaceState(null, '', novo);
  } catch (e) { /* endereço travado (iframe/sandbox): segue sem lembrar */ }
}

// Abre a tela que estava aberta antes do F5. Chamada pelo auth.js
// depois que o login é confirmado — antes disso não dá pra saber se o
// usuário tem acesso à aba.
function abrirTelaInicial() {
  const nome = (location.hash || '').replace(/^#/, '').trim();
  if (!nome || !Object.prototype.hasOwnProperty.call(TOOLS, nome)) { showDashboard(); return; }

  // Não reabre uma aba que este usuário não pode ver (ex.: alguém salvou
  // o link do Financeiro e depois virou atendente). applyRole já escondeu
  // o item do menu; usamos isso como permissão.
  const item = document.querySelector(`.nav-item[data-tool="${nome}"]`);
  if (!item || item.style.display === 'none' || item.classList.contains('soon')) {
    showDashboard(); return;
  }
  loadTool(nome);
}

function loadTool(name) {
  if (!Object.prototype.hasOwnProperty.call(TOOLS, name)) return;   // "#toString" no endereço não é ferramenta
  const url = TOOLS[name];
  if (!url) return;

  // Bloqueia ferramentas "em breve" (ex: videos pro atendente).
  // O card/nav recebe a classe .soon via applyRole quando nao-admin.
  const navEl  = document.querySelector(`.nav-item[data-tool="${name}"]`);
  const cardEl = document.querySelector(`.tool-card[data-card-tool="${name}"]`);
  if ((navEl && navEl.classList.contains('soon')) ||
      (cardEl && cardEl.classList.contains('soon'))) {
    return;
  }

  hideAll();

  const view = document.getElementById('view-' + name);
  if (!view) return;

  // Lazy-mount: cria o iframe só na primeira vez
  let iframe = view.querySelector('iframe.tool-iframe');
  if (!iframe) {
    iframe = document.createElement('iframe');
    iframe.className = 'tool-iframe';
    // cache-busting: força o navegador a baixar a versão nova da tela (window.__LUX_VERSION, definido no index.html)
    const _v = (typeof window !== 'undefined' && window.__LUX_VERSION) ? window.__LUX_VERSION : '0';
    iframe.src = url + (url.indexOf('?') >= 0 ? '&' : '?') + 'v=' + encodeURIComponent(_v);
    iframe.allow = 'clipboard-write';
    iframe.allowFullscreen = true;
    view.appendChild(iframe);
  }

  view.classList.add('show');
  setNav(name);
  lembrarTela(name);
  pausarFerramentas(name);   // só a ferramenta aberta continua trabalhando

  // Preenche o nome do atendente na topbar (Lux Music e Figurinhas)
  const atendenteSlots = { musica: 'musicAtendente', figurinhas: 'figurinhasAtendente' };
  if (atendenteSlots[name]) {
    const slot = document.getElementById(atendenteSlots[name]);
    if (slot) {
      const nm = (document.getElementById('user-name') || {}).textContent
              || (document.getElementById('user-email') || {}).textContent || '';
      // como TEXTO: o nome vem da conta Google e não pode ser lido como HTML
      slot.textContent = '';
      if (nm) { const forte = document.createElement('strong'); forte.textContent = nm; slot.append('Atendente: ', forte); }
    }
  }

  document.getElementById('mainContent').scrollTo(0, 0);
}

function hideAll() {
  document.getElementById('view-dashboard').style.display = 'none';
  document.querySelectorAll('.tool-panel').forEach(el => el.classList.remove('show'));
}

function setNav(tool) {
  document.querySelectorAll('.nav-item').forEach(i =>
    i.classList.toggle('active', i.dataset.tool === tool)
  );
}

// ── ECONOMIA NO CELULAR: pausar (e soltar) o que está escondido ─────────
// Cada ferramenta vive num iframe que NUNCA era desmontado: depois que o
// atendente trocava de aba, ela seguia consultando o servidor a cada poucos
// segundos e as fotos dela seguiam ocupando memória. Com 3 ou 4 ferramentas
// abertas, o navegador do celular estoura e RECARREGA a página sozinho — é aí
// que o atendente perde o que estava fazendo.
//
// Agora, ao sair de uma ferramenta:
//   1. avisamos ela (postMessage 'lux:pausar') pra parar os timers;
//   2. ela responde se está OCUPADA (dados na tela ou trabalho em andamento);
//   3. se responder que está VAZIA e ficar 2 minutos escondida, o iframe é
//      descarregado e a memória volta. Ao reabrir, ela monta de novo, limpa.
// Ferramenta que não entende essas mensagens NUNCA é descarregada — continua
// funcionando exatamente como antes.
const LIBERAR_MS = 120000;   // 2 min escondida e vazia → devolve a memória
const _toolEstado = {};      // nome → 'livre' | 'ocupado' (só quem responde)
const _toolTimer  = {};      // nome → timer de liberação

function _toolIframe(name) {
  const view = document.getElementById('view-' + name);
  return view ? view.querySelector('iframe.tool-iframe') : null;
}
function _avisarTool(name, aviso) {
  const f = _toolIframe(name);
  try { if (f && f.contentWindow) f.contentWindow.postMessage({ lux: aviso }, '*'); } catch (e) {}
}
function pausarFerramentas(ativa) {
  Object.keys(TOOLS).forEach((name) => {
    if (name === ativa || !_toolIframe(name)) return;
    _avisarTool(name, 'pausar');
    if (_toolTimer[name]) clearTimeout(_toolTimer[name]);
    _toolTimer[name] = setTimeout(() => {
      _toolTimer[name] = null;
      const el = _toolIframe(name);
      const view = document.getElementById('view-' + name);
      if (!el || !view || view.classList.contains('show')) return;
      if (_toolEstado[name] !== 'livre') return;   // só descarrega quem AVISOU que está vazia
      el.remove();
      delete _toolEstado[name];
    }, LIBERAR_MS);
  });
  if (ativa) {
    if (_toolTimer[ativa]) { clearTimeout(_toolTimer[ativa]); _toolTimer[ativa] = null; }
    _avisarTool(ativa, 'retomar');
  }
}
window.addEventListener('message', (e) => {
  const d = e.data;
  if (!d || d.lux !== 'estado') return;
  Object.keys(TOOLS).forEach((name) => {
    const f = _toolIframe(name);
    if (f && f.contentWindow === e.source) _toolEstado[name] = d.ocupado ? 'ocupado' : 'livre';
  });
});

// ── BOLINHA DA SITUAÇÃO (31/12/2026, Thiago) ───────────────
// Verde = no ar · vermelha = manutenção (marcada à mão) ou servidor sem responder · cinza = ainda sem resposta.
// Quem confere os servidores é o Worker lux-status, a cada 2 min; aqui só lemos o resultado e pintamos.
// Marcar manutenção: node lux-status/marcar.mjs vermelho <ferramenta> "motivo"  (verde <ferramenta> para voltar)
const STATUS_URL = 'https://lux-status.plataformalux.workers.dev/';
let _statusFalhas = 0;
function pintarStatus(ferramentas) {
  document.querySelectorAll('.nav-item[data-tool], .tool-card[data-card-tool]').forEach((el) => {
    const bola = el.querySelector('.st-dot');
    if (!bola) return;
    const s = (ferramentas && ferramentas[el.dataset.tool || el.dataset.cardTool]) || { cor: 'cinza', texto: 'Verificando', motivo: '' };
    bola.classList.toggle('verde', s.cor === 'verde');
    bola.classList.toggle('vermelho', s.cor === 'vermelho');
    const dica = s.texto + (s.motivo ? ': ' + s.motivo : '');
    bola.title = dica;
    bola.setAttribute('role', 'img');
    bola.setAttribute('aria-label', dica);
    const linha = el.querySelector('.st-linha');
    if (linha) {
      linha.classList.toggle('vermelho', s.cor === 'vermelho');
      linha.title = dica;
      linha.querySelector('.st-txt').textContent = s.texto;
    }
  });
}
async function atualizarStatus() {
  if (document.hidden) return;
  try {
    const r = await fetch(STATUS_URL, { cache: 'no-store' });
    const d = await r.json();
    if (!d.ok) throw new Error('sem resposta');
    _statusFalhas = 0;
    pintarStatus(d.ferramentas);
  } catch (e) {
    // internet do atendente oscilou: mantém o que já estava na tela; depois de 3 falhas não dá mais para afirmar nada
    if (++_statusFalhas >= 3) pintarStatus(null);
  }
}
atualizarStatus();
setInterval(atualizarStatus, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) atualizarStatus(); });

// ── SIDEBAR MOBILE ─────────────────────────────────────────
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('show');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

// ═══════════════════════════════════════════════════════════════
// SISTEMA DE ALERTAS MANUAIS
// ═══════════════════════════════════════════════════════════════
// Admin dispara alertas via Atendimento.
// Aqui (no shell) ficamos escutando alertas pendentes e mostramos
// pop-up bloqueante pro atendente. Admin não vê próprios alertas.
// ═══════════════════════════════════════════════════════════════

let alertasPollTimer   = null;
let alertaModalAberto  = false;
let alertasNaFila      = []; // fila de pendentes ainda não exibidos

function alertasEnsureStyles() {
  if (document.getElementById('lux-alertas-styles')) return;
  const style = document.createElement('style');
  style.id = 'lux-alertas-styles';
  style.textContent = `
.lux-alert-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.7);
  z-index: 999999;
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
.lux-alert-modal {
  background: #111114;
  border: 2px solid rgba(232,168,76,.7);
  border-radius: 14px;
  padding: 1.6rem 1.4rem;
  max-width: 480px; width: 100%;
  box-shadow: 0 0 60px rgba(232,168,76,.18);
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #E8E4DC;
  animation: luxAlertIn .25s ease-out;
}
@keyframes luxAlertIn {
  from { opacity: 0; transform: scale(.92) translateY(-10px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
.lux-alert-header { text-align: center; margin-bottom: 1.2rem; }
.lux-alert-icon-wrap {
  display: inline-flex; width: 54px; height: 54px;
  border-radius: 50%; background: rgba(232,168,76,.15);
  align-items: center; justify-content: center;
  margin-bottom: 10px; font-size: 28px;
}
.lux-alert-title {
  font-family: 'Cinzel', Georgia, serif;
  font-size: 16px; color: #E8A84C;
  font-weight: 600; letter-spacing: .12em;
  text-transform: uppercase; margin: 0;
}
.lux-alert-meta {
  font-size: 11px; color: #8A8680; margin-top: 4px;
}
.lux-alert-body {
  background: #18181C;
  border: 1px solid rgba(201,168,76,.15);
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 1.2rem;
  font-size: 14px; line-height: 1.6;
  white-space: pre-wrap; word-break: break-word;
  max-height: 50vh; overflow-y: auto;
}
.lux-alert-btn {
  width: 100%;
  background: linear-gradient(135deg, #C9A84C, #E2BA5F);
  border: none; color: #000;
  padding: 12px; border-radius: 8px;
  font-size: 13px; font-weight: 600;
  letter-spacing: .12em; text-transform: uppercase;
  cursor: pointer;
  font-family: 'Cinzel', Georgia, serif;
  transition: filter .15s, transform .1s;
}
.lux-alert-btn:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}
.lux-alert-btn:disabled { opacity: .5; cursor: wait; }
.lux-alert-footer {
  font-size: 11px; color: #666;
  text-align: center; margin-top: 10px;
}
@media (max-width: 520px) {
  .lux-alert-modal { padding: 1.2rem 1rem; }
  .lux-alert-title { font-size: 14px; }
}
  `;
  document.head.appendChild(style);
}

function alertasEscapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function alertasFmtTime(ts) {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  if (min < 1)  return 'agora há pouco';
  if (min < 60) return `há ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24)   return `há ${h} h`;
  const d = Math.floor(h / 24);
  return `há ${d} dia${d>1?'s':''}`;
}

function alertasShowModal(alerta) {
  if (alertaModalAberto) return; // já tem um aberto
  alertaModalAberto = true;

  alertasEnsureStyles();

  const overlay = document.createElement('div');
  overlay.className = 'lux-alert-overlay';
  overlay.id = 'lux-alert-overlay-' + alerta.id;
  overlay.innerHTML = `
    <div class="lux-alert-modal" role="dialog" aria-modal="true">
      <div class="lux-alert-header">
        <div class="lux-alert-icon-wrap">🔔</div>
        <h3 class="lux-alert-title">Atualização importante</h3>
        <div class="lux-alert-meta">enviado pela coordenação · ${alertasFmtTime(alerta.criadoEm)}</div>
      </div>
      <div class="lux-alert-body">${alertasEscapeHtml(alerta.mensagem)}</div>
      <button class="lux-alert-btn" id="lux-alert-btn-${alerta.id}">
        ✓ Entendi
      </button>
      <div class="lux-alert-footer">
        Esta mensagem não aparecerá mais após confirmar.
      </div>
    </div>
  `;

  // Bloqueia ESC pra não fechar acidentalmente
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') e.preventDefault();
  });

  document.body.appendChild(overlay);

  const btn = document.getElementById('lux-alert-btn-' + alerta.id);
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Confirmando...';
    try {
      if (window.__luxFetch) {
        await window.__luxFetch(ALERTAS_WORKER_URL + '/alertas/' + alerta.id + '/seen', { method: 'POST' });
      }
    } catch (e) {
      // mesmo se der erro de rede, fechamos o pop-up (tenta de novo se necessário)
    }

    // Fecha esse modal
    overlay.remove();
    alertaModalAberto = false;

    // Mostra o próximo da fila se houver
    if (alertasNaFila.length > 0) {
      const proximo = alertasNaFila.shift();
      setTimeout(() => alertasShowModal(proximo), 300);
    }
  });
}

async function alertasFetchPending() {
  // Aguarda __luxFetch estar disponível (auth carregou)
  if (!window.__luxFetch) return;
  // Celular com a tela apagada / app em segundo plano: não gasta rede nem bateria.
  // Quando o atendente volta, o visibilitychange abaixo consulta na hora.
  if (document.hidden) return;

  try {
    const resp = await window.__luxFetch(ALERTAS_WORKER_URL + '/alertas/pending');
    if (!resp.ok) return;
    const data = await resp.json();
    if (!data.ok || !Array.isArray(data.alertas)) return;

    // Filtra os que ainda não estão na fila nem sendo exibidos
    const idsConhecidos = new Set(alertasNaFila.map(a => a.id));
    const overlayIds = Array.from(document.querySelectorAll('[id^="lux-alert-overlay-"]'))
      .map(el => el.id.replace('lux-alert-overlay-', ''));
    overlayIds.forEach(id => idsConhecidos.add(id));

    const novos = data.alertas.filter(a => !idsConhecidos.has(a.id));

    if (novos.length === 0) return;

    // Adiciona à fila e exibe o primeiro se não tem modal aberto
    novos.forEach(a => alertasNaFila.push(a));
    if (!alertaModalAberto) {
      const primeiro = alertasNaFila.shift();
      alertasShowModal(primeiro);
    }
  } catch (e) {
    // silencia erros (rede instável, etc) — tenta de novo no próximo ciclo
  }
}

function alertasStartPolling() {
  if (alertasPollTimer) return;
  // Primeira chamada com delay curto pra dar tempo do auth carregar
  setTimeout(alertasFetchPending, 2000);
  alertasPollTimer = setInterval(alertasFetchPending, ALERTAS_POLL_INTERVAL);
}

// Inicia polling assim que o shell carrega
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', alertasStartPolling);
} else {
  alertasStartPolling();
}
// Voltou pra tela: confere os alertas na hora (o ciclo pula enquanto está escondido)
document.addEventListener('visibilitychange', () => { if (!document.hidden) alertasFetchPending(); });

// Expõe pro atendimento.html avisar o shell que dispararam um alerta
window.luxAlertasRefresh = alertasFetchPending;

// Exposto pro auth.js e pro HTML inline
window.showDashboard    = showDashboard;
window.abrirTelaInicial = abrirTelaInicial;
window.loadTool         = loadTool;
window.handleNav     = handleNav;
window.toggleSidebar = toggleSidebar;
window.closeSidebar  = closeSidebar;
