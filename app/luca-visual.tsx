'use client';
import React from 'react';

// ═══════════════════════════════════════════════════════════════════════
// Elementos visuais do SISTEMA LUCA, reproduzidos no site da WAC
// (Leonardo, 15/12/2026): céu azul-marinho com estrelas e constelações,
// estrelas cadentes, logo do cubo (hexágonos + núcleo azul), painel do menu
// com borda LED azul e cartões brancos — como o LUCA é por dentro.
// ═══════════════════════════════════════════════════════════════════════

export const NAVY = '#0c1a3a';
export const NAVY_FUNDO = '#081326';
export const NEON = '#4f8ff7';

// ─── Logo do cubo (mesma do menu lateral do LUCA) ─────────────────────
const OUTER = '120,5 214,60 214,168 120,223 26,168 26,60';
const MID = '120,33 190,73 190,155 120,195 50,155 50,73';
const INNER = '120,60 167,87 167,141 120,168 73,141 73,87';

export function LucaLogo({ className = 'w-[120px]', id = 'luca' }: { className?: string; id?: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 240 228" width="100%" style={{ display: 'block', overflow: 'visible' }} role="img" aria-label="WAC LUCA">
        <defs>
          <radialGradient id={`${id}-nucleo`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={NEON} stopOpacity="0.32" />
            <stop offset="1" stopColor={NEON} stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-brilho`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="b" />
            <feFlood floodColor="#d2dbff" floodOpacity="0.75" />
            <feComposite in2="b" operator="in" result="halo" />
            <feMerge><feMergeNode in="halo" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <circle cx="120" cy="108" r="62" fill={`url(#${id}-nucleo)`} />
        <g fill="none" stroke="#4a7fd6" strokeWidth="1.15" strokeLinejoin="round" strokeOpacity="0.55">
          <polygon points={OUTER} />
          <polygon points={MID} />
          <polygon points={INNER} stroke="#8a7cf0" />
          <line x1="120" y1="5" x2="120" y2="87" />
          <line x1="26" y1="60" x2="96.5" y2="100" />
          <line x1="214" y1="60" x2="143.5" y2="100" />
          <line x1="26" y1="168" x2="120" y2="114" />
          <line x1="214" y1="168" x2="120" y2="114" />
          <line x1="120" y1="223" x2="120" y2="114" />
        </g>
        <polygon points="120,87 143.5,100 120,114 96.5,100" fill="#6d5cf0" fillOpacity="0.38"
          stroke="#4a7fd6" strokeWidth="1.15" strokeLinejoin="round" strokeOpacity="0.55" />
        <text x="120" y="83" textAnchor="middle" fill="#bcd6ff" fontSize="17" fontWeight="800"
          fontFamily="Montserrat, Arial, Helvetica, sans-serif" letterSpacing="9" dx="4.5">WAC</text>
        <text x="120" y="157" textAnchor="middle" fill="#ffffff" fontSize="74" fontWeight="900" filter={`url(#${id}-brilho)`}
          textLength="232" lengthAdjust="spacingAndGlyphs"
          fontFamily="Montserrat, 'Arial Black', Arial, Helvetica, sans-serif">LUCA</text>
      </svg>
    </div>
  );
}

// ─── Céu do LUCA: estrelas, constelações e estrelas cadentes ──────────
// Posições fixas (sem Math.random) pra não divergir entre servidor e cliente.
const ESTRELAS: [number, number, number, number][] = Array.from({ length: 70 }, (_, i) => {
  const x = (i * 37.7 + 11) % 100;
  const y = (i * 61.3 + 7) % 100;
  const r = 0.5 + ((i * 7) % 5) * 0.28;
  const op = 0.18 + ((i * 3) % 6) * 0.11;
  return [x, y, r, op];
});
const CONSTELACOES: [number, number, number, number][] = [
  [6, 18, 13, 30], [13, 30, 19, 22], [19, 22, 24, 36],
  [71, 12, 78, 24], [78, 24, 86, 17], [86, 17, 93, 29],
  [8, 78, 15, 66], [15, 66, 23, 74],
  [80, 70, 88, 82], [88, 82, 95, 72],
];

export function CeuLuca({ cadentes = true }: { cadentes?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: `radial-gradient(1200px 600px at 70% 10%, #16295a 0%, ${NAVY} 45%, ${NAVY_FUNDO} 100%)` }} />
      <svg className="absolute inset-0 w-full h-full">
        {CONSTELACOES.map(([x1, y1, x2, y2], i) => (
          <line key={`c${i}`} x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`} stroke="#9cc0ff" strokeWidth="0.6" opacity="0.14" />
        ))}
        {ESTRELAS.map(([x, y, r, op], i) => (
          <circle key={`e${i}`} cx={`${x}%`} cy={`${y}%`} r={r} fill="#dbe6ff" opacity={op}
            className={i % 5 === 0 ? 'luca-cintila' : undefined}
            style={i % 5 === 0 ? { animationDelay: `${(i % 7) * 0.6}s` } : undefined} />
        ))}
      </svg>
      {cadentes && (
        <>
          <span className="luca-cadente" style={{ top: '14%', left: '8%', animationDelay: '1s', animationDuration: '9s' }} />
          <span className="luca-cadente" style={{ top: '42%', left: '35%', animationDelay: '5s', animationDuration: '12s' }} />
          <span className="luca-cadente" style={{ top: '22%', left: '62%', animationDelay: '8s', animationDuration: '11s' }} />
        </>
      )}
      <style>{`
        .luca-cadente { position:absolute; width:90px; height:2px; border-radius:2px; opacity:0;
          background:linear-gradient(90deg,rgba(255,255,255,0),rgba(195,215,255,0.95));
          filter:drop-shadow(0 0 4px rgba(255,255,255,0.6));
          animation-name:luca-cadente; animation-iteration-count:infinite; animation-timing-function:ease-in; }
        @keyframes luca-cadente {
          0% { opacity:0; transform:rotate(28deg) translateX(-40px); }
          1% { opacity:1; } 8% { opacity:0.9; }
          12% { opacity:0; transform:rotate(28deg) translateX(420px); }
          100% { opacity:0; transform:rotate(28deg) translateX(420px); }
        }
        .luca-cintila { animation: luca-cintila 4s ease-in-out infinite; }
        @keyframes luca-cintila { 0%,100% { opacity:0.9; } 50% { opacity:0.2; } }
      `}</style>
    </div>
  );
}

// ─── Mockup do sistema: menu lateral + Fluxo Mensal / Painel de Entregas ──
const MENU_PRINCIPAL = [
  { l: 'Início' },
  { l: 'Carteiras', ativo: true },
  { l: 'Chat', chat: true },
  { l: 'Obrigações do Fiscal' },
  { l: 'Agenda' },
  { l: 'DOCS', docs: true },
];
const MENU_MAIS = ['Atendimentos Internos', 'Planejamento', 'Plano do dia', 'Atribuições', 'Agentes IA'];
const ABAS = [
  { l: 'Forma de Envio', c: 'bg-yellow-400 text-slate-900' },
  { l: 'Fluxo Mensal', c: 'bg-[#1d4ed8] text-white ring-2 ring-white/80' },
  { l: 'Guias e Recibos', c: 'bg-teal-500 text-white' },
  { l: 'Particularidades', c: 'bg-violet-500 text-white' },
  { l: 'DOCS', c: 'bg-teal-600 text-white', badge: 77 },
];
const OBRIG = ['PGDAS', 'DAS', 'DCTFWeb', 'Reinf', 'SPED', 'DIME'];
const EMPRESAS = ['Alpha Comércio', 'Bravo Serviços', 'Delta Indústria', 'Echo Tech', 'Fox Logística'];
const cor = (r: number, c: number) => {
  const v = (r * 5 + c * 3) % 9;
  return v < 5 ? 'bg-emerald-500' : v < 7 ? 'bg-rose-500' : v < 8 ? 'bg-amber-400' : 'bg-slate-200';
};

export function LucaAppMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] blur-2xl" style={{ background: 'radial-gradient(closest-side, rgba(79,143,247,0.35), transparent)' }} />
      <div className="relative rounded-2xl overflow-hidden ring-1 ring-[#4f8ff7]/60 shadow-[0_30px_80px_-20px_rgba(2,6,23,0.9),0_0_40px_-10px_rgba(79,143,247,0.6)]">
        {/* Barra do navegador */}
        <div className="h-7 flex items-center gap-1.5 px-3 bg-[#0a1630] border-b border-white/10">
          <span className="w-2 h-2 rounded-full bg-red-400" />
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="ml-auto text-[9px] text-white/40 font-bold tracking-widest uppercase">luca.wacapoio.com.br</span>
        </div>
        <div className="relative flex" style={{ background: NAVY }}>
          <CeuLuca cadentes={false} />
          {/* Menu lateral */}
          <aside className="relative z-10 w-[132px] shrink-0 border-r border-[#4f8ff7]/30 px-2 pt-3 pb-3">
            <LucaLogo className="w-[78px] mx-auto mb-3" id="mock" />
            <div className="rounded-lg ring-1 ring-[#4f8ff7]/60 bg-white/[0.04] p-1 shadow-[0_0_12px_-4px_rgba(79,143,247,0.8)] space-y-0.5">
              {MENU_PRINCIPAL.map(m => (
                <div key={m.l}
                  className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[8.5px] font-bold ${m.ativo ? 'text-white' : m.chat ? 'text-white bg-emerald-500/10 ring-1 ring-emerald-400/30' : 'text-white/85'}`}
                  style={m.ativo ? { background: 'linear-gradient(90deg, rgba(79,143,247,0.55), rgba(109,92,240,0.55))' } : undefined}>
                  {m.chat
                    ? <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    : <span className="w-1 h-1 rounded-full bg-[#9cc0ff]" />}
                  {m.docs
                    ? <span className="rounded px-1 py-px text-[7.5px] text-white" style={{ background: 'linear-gradient(90deg,#14b8a6,#f59e0b)' }}>DOCS</span>
                    : m.l}
                </div>
              ))}
            </div>
            <p className="mt-2.5 mb-1 px-1 text-[7px] font-bold uppercase tracking-[0.2em] text-[#9cc0ff]/60">Mais</p>
            <div className="space-y-1 px-1">
              {MENU_MAIS.map(m => <p key={m} className="text-[8px] text-white/60 truncate">{m}</p>)}
            </div>
            <div className="mt-2 rounded-md bg-amber-400 px-1.5 py-1 text-[8px] font-bold text-slate-900">Reforma Tributária</div>
          </aside>

          {/* Conteúdo: carteira fiscal com o Painel de Entregas */}
          <div className="relative z-10 flex-1 min-w-0 p-3">
            <div className="rounded-xl ring-1 ring-[#4f8ff7]/70 p-2.5 mb-2" style={{ background: 'linear-gradient(135deg, #16295a 0%, #0c1a3a 100%)' }}>
              <p className="text-[7px] text-blue-200/80">Carteiras / Fiscal</p>
              <p className="text-[13px] font-extrabold text-white leading-tight">Carteira Alpha</p>
              <p className="text-[7.5px] text-blue-200/80">Carteira fiscal · 48 empresas</p>
              <div className="mt-1.5 flex gap-1">
                <span className="rounded-full bg-[#4f8ff7] px-2 py-0.5 text-[7px] font-bold text-white">+ Adicionar Empresa</span>
                <span className="rounded-full bg-white/10 ring-1 ring-white/20 px-2 py-0.5 text-[7px] font-bold text-white">Importar Planilha</span>
                <span className="ml-auto rounded-full bg-violet-500 px-2 py-0.5 text-[7px] font-bold text-white">Certificados</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {ABAS.map(a => (
                <span key={a.l} className={`relative rounded px-1.5 py-0.5 text-[7.5px] font-bold ${a.c}`}>
                  {a.l}
                  {a.badge && (
                    <span className="absolute -top-2 -right-2 inline-flex items-center rounded-full bg-[#25D366] px-1 text-[7px] font-extrabold text-white ring-1 ring-white">{a.badge}</span>
                  )}
                </span>
              ))}
            </div>
            <div className="rounded-xl bg-white p-2 shadow-[0_0_0_1px_rgba(79,143,247,0.5)]">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-[9px] font-extrabold text-slate-900">Painel de Entregas · Dezembro</p>
                <span className="flex items-center gap-1 text-[7px] font-bold text-emerald-600"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Ao vivo</span>
              </div>
              <div className="grid gap-[3px]" style={{ gridTemplateColumns: `68px repeat(${OBRIG.length}, 1fr)` }}>
                <div />
                {OBRIG.map(o => <div key={o} className="text-[6.5px] font-bold text-slate-500 text-center truncate">{o}</div>)}
                {EMPRESAS.map((e, r) => (
                  <React.Fragment key={e}>
                    <div className="text-[7px] font-semibold text-slate-700 truncate flex items-center">{e}</div>
                    {OBRIG.map((_, c) => <div key={c} className={`h-3.5 rounded-sm ${cor(r, c)}`} />)}
                  </React.Fragment>
                ))}
              </div>
              <div className="mt-1.5 pt-1.5 border-t border-slate-100 flex items-center gap-2 text-[6.5px] text-slate-500">
                <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-sm bg-emerald-500" />Guia anexada</span>
                <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-sm bg-rose-500" />Pendente</span>
                <span className="flex items-center gap-0.5"><span className="w-1.5 h-1.5 rounded-sm bg-amber-400" />Vence hoje</span>
                <span className="ml-auto font-bold text-emerald-700">81% entregue</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-3 -right-3 rounded-full bg-[#0c1a3a] ring-1 ring-[#4f8ff7]/70 shadow-[0_0_20px_-4px_rgba(79,143,247,0.9)] px-3 py-1.5 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] font-bold text-white uppercase tracking-widest">Sistema próprio · WAC</span>
      </div>
    </div>
  );
}

// ─── Mockup "Gestão da Semana" (mesmo da página do LUCA) ─────────────────
const TIME = [
  { n: 'Marina S.', c: 'ALPHA · BRAVO', q: 12, p: 92, cor: 'bg-emerald-500', av: 'bg-emerald-500' },
  { n: 'Camila R.', c: 'DELTA · ECHO', q: 9, p: 78, cor: 'bg-indigo-500', av: 'bg-indigo-500' },
  { n: 'Rafael C.', c: 'FOX · GAMMA', q: 8, p: 65, cor: 'bg-blue-500', av: 'bg-blue-500' },
  { n: 'Bruno A.', c: 'DELTA · KILO', q: 6, p: 48, cor: 'bg-amber-500', av: 'bg-amber-500' },
];

export function LucaSemanaMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-5 rounded-[2rem] blur-2xl" style={{ background: 'radial-gradient(closest-side, rgba(79,143,247,0.3), transparent)' }} />
      <div className="relative rounded-2xl overflow-hidden bg-white ring-1 ring-[#4f8ff7]/60 shadow-[0_30px_70px_-25px_rgba(2,6,23,0.9)]">
        <div className="px-4 py-3" style={{ background: NAVY }}>
          <p className="text-[9px] uppercase tracking-[0.2em] text-blue-200/70">Painel do escritório</p>
          <div className="flex items-center justify-between">
            <p className="text-sm font-extrabold text-white">Gestão da Semana · Seu Escritório</p>
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-bold text-white">Ao vivo</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3 border-b border-slate-100">
          {[['Tarefas em aberto', '47', '12 hoje', 'text-slate-900'], ['Evoluções hoje', '23', '▲ 4 vs ontem', 'text-slate-900'], ['Prazos semana', '8', '2 pra hoje', 'text-rose-600']].map(([t, n, s, c]) => (
            <div key={t} className="rounded-lg border border-slate-200 px-2.5 py-2">
              <p className="text-[7.5px] font-bold uppercase tracking-wider text-slate-500">{t}</p>
              <p className={`text-lg font-black ${c}`}>{n}</p>
              <p className="text-[8px] text-emerald-600 font-semibold">{s}</p>
            </div>
          ))}
        </div>
        <div className="p-3 border-b border-slate-100">
          <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-800 mb-2">Time · Atribuições fixas</p>
          <div className="space-y-2">
            {TIME.map(t => (
              <div key={t.n} className="flex items-center gap-2">
                <span className={`w-5 h-5 rounded-full ${t.av} text-white text-[9px] font-bold flex items-center justify-center`}>{t.n[0]}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-[9px]">
                    <span className="font-bold text-slate-800">{t.n} <span className="font-normal text-slate-400 text-[8px]">{t.c}</span></span>
                    <span className="text-slate-500">{t.q} · <b className="text-slate-800">{t.p}%</b></span>
                  </div>
                  <div className="mt-0.5 h-1.5 rounded-full bg-slate-100"><div className={`h-1.5 rounded-full ${t.cor}`} style={{ width: `${t.p}%` }} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-3 space-y-1.5">
          <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-800">Prioridades da semana</p>
          {[['ALTA', 'bg-rose-600', 'bg-rose-50 border-rose-200', 'Fechar balancete ALPHA — nov/26'], ['MÉDIA', 'bg-amber-500', 'bg-amber-50 border-amber-200', 'Cobrar extratos BRAVO — novembro'], ['BAIXA', 'bg-slate-500', 'bg-slate-50 border-slate-200', 'Revisar contrato DELTA']].map(([n, b, bg, t]) => (
            <div key={t} className={`flex items-center gap-2 rounded-md border px-2 py-1 ${bg}`}>
              <span className={`rounded px-1.5 py-0.5 text-[7.5px] font-black text-white ${b}`}>{n}</span>
              <span className="text-[9px] font-semibold text-slate-800">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
