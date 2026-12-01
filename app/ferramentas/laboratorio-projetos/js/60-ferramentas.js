/* Laboratório — 60-ferramentas.js: 🧰 AS SUAS FERRAMENTAS NUM LUGAR SÓ.
   Cada ferramenta é um HTML que funciona sozinho (pasta ferramentas/). Abre aqui dentro
   e continua guardando os próprios dados. "↗ Tela própria" abre numa aba só dela.
   30/11-D: 🔬 Dissecador, 🗺 Mapeador, 🚀 Meu Projeto, ✂️ Dividir e Juntar (sem Python),
   🔗 atalhos para as ferramentas do jurídico e ▶ Rodar os kits (PC: janela do Windows; celular: Termux). */
(function (LB) {
  'use strict';
  const { $, esc } = LB;
  const FERR = [
    { id: 'mapeador', icone: '🗺', nome: 'Mapeador de Projeto', arq: 'mapeador.html', desc: 'Abra o ZIP (Replit, GitHub…): mapa de quem usa quem, entrada, hubs, API, arquivos soltos e imports quebrados. Entende @/ e @shared/. 📑 Relatório com rotas e tabelas.' },
    { id: 'dissecador', icone: '🔬', nome: 'Dissecador de Código', arq: 'dissecador.html', desc: 'Um arquivo grande (ou dentro do ZIP) vira índice + blocos: componentes, funções, hooks, rotas, tabelas. Copia, salva, 🤖 explica e baixa os blocos num ZIP.' },
    { id: 'dividir', icone: '✂️', nome: 'Dividir e Juntar', arq: 'dividir-juntar.html', desc: 'Projeto → 1 HTML, 1 HTML → projeto, arquivo grande → partes e partes → 1 arquivo. Faz aqui mesmo o que os kits .py faziam, sem Termux.' },
    { id: 'meuprojeto', icone: '🚀', nome: 'Meu Projeto', arq: 'meu-projeto.html', desc: 'Guarde e edite projetos aqui; baixe ZIP ou um setup (Windows .bat/.ps1 e Termux .sh) que cria TODOS os arquivos e já abre o app.' },
    { id: 'montador', icone: '🧩', nome: 'Montador Universal', arq: 'montador.html', desc: 'Abre qualquer arquivo (PDF, Word, Excel…) e cria modelos de regras por linha.' },
    { id: 'picotador', icone: '✂️', nome: 'Picotador de Memória', arq: 'picotador.html', desc: 'Corta e divide memórias, backups e conversas grandes em pedaços.' },
    { id: 'faxina', icone: '🧹', nome: 'Faxina de Repetidos', arq: 'faxina.html', desc: 'Tira arquivos repetidos de zips e pastas, dá nome pelo título e separa por tipo.' },
    { id: 'arrumador', icone: '🗃', nome: 'Arrumador de Backups', arq: 'arrumador.html', desc: 'Junta backups (Jurídico, Colador, memórias do Mini SK), separa por projeto/data.' },
    { id: 'numerador', icone: '🔢', nome: 'Numerador de Códigos', arq: 'numerador.html', desc: 'Junta muitos HTML, tira repetidos e parecidos, e baixa numerados com índice.' },
    { id: 'preparador', icone: '🧰', nome: 'Preparador Universal', arq: 'preparador.html', desc: 'Prepara qualquer projeto (até monorepo do Replit) para .exe, APK e Netlify.' },
    { id: 'colador', icone: '🔗', nome: 'Colador de Links', arq: 'colador.html', desc: 'Guarda e abre os links das suas versões, com dois visores e exportar em MD.' },
    { id: 'meuchat', icone: '💬', nome: 'Meu Chat (tela inteira)', arq: '../../meu-chat/index.html', desc: 'O seu chat com as suas chaves, 🦙 Ollama, voz, memória, internet e fotos. (Também está na aba 🤖 IA.)' },
  ];
  // 🔗 as ferramentas do jurídico, abertas daqui sem cópia (é o mesmo arquivo: muda lá, muda aqui)
  const ATALHOS = [
    { id: 'j-navegador', icone: '🌐', nome: 'Navegador SK', arq: '../../navegador-sk/index.html', desc: 'Abre sites aqui dentro, modo leitura e tradução.' },
    { id: 'j-banco', icone: '🗄', nome: 'Banco de Dados (consultor)', arq: '../../banco-neon.html', desc: 'Veja as tabelas do Neon/Supabase/Replit, 🔎 Reconhecer, backup e mande o esquema para a IA.' },
    { id: 'j-raiox', icone: '🩻', nome: 'Raio-X de ZIP', arq: '../../raio-x-zip.html', desc: 'Zip gigante sem travar: plano do projeto e ZIP pequeno com o importante.' },
    { id: 'j-extrator-regras', icone: '🧩', nome: 'Extrator de Regras', arq: '../../extrator-regras.html', desc: 'Acha regras, prompts e modelos de peça nos arquivos do jurídico antigo.' },
    { id: 'j-cacabug', icone: '🐞', nome: 'Caça-Bug', arq: '../../cacabug/index.html', desc: 'Acha e conserta erros nos seus códigos.' },
    { id: 'j-organizador', icone: '🗂', nome: 'Organizador de Códigos', arq: '../../organizador-codigos.html', desc: 'Vários códigos/zips: o que cada um faz, % de semelhança, separa repetidos.' },
    { id: 'j-desmontador', icone: '🧪', nome: 'Mudar e desmontar', arq: '../../desmontador-codigo.html', desc: 'Toque numa parte do código e mude na hora; separa e junta peças.' },
    { id: 'j-comparador', icone: '⚖️', nome: 'Comparador de Versões', arq: '../../comparador.html', desc: 'Compara versões de um projeto e junta o que falta.' },
    { id: 'j-restaurador', icone: '♻️', nome: 'Restaurador Universal', arq: '../../desmontador-backup.html', desc: 'Backups de qualquer app seu: descobre o que é e devolve no formato original.' },
    { id: 'j-chaves', icone: '🔑', nome: 'Gerenciador de Chaves', arq: '../../gerenciador-chaves.html', desc: 'Suas chaves só neste aparelho, com teste.' },
    { id: 'j-extrator', icone: '🌐', nome: 'Extrator de Sites', arq: '../../extrator.html', desc: 'Puxa o texto inteiro de uma página.' },
    { id: 'j-colecionador', icone: '🧰', nome: 'Colecionador de Comandos', arq: '../../colecionador.html', desc: 'Seus comandos com explicação.' },
  ];
  // os códigos que você trouxe (feitos pelo Claude antigo / outras IAs) — do jeito que vieram
  const SEUS = [
    { id: 'aistudio', icone: '🤖', nome: 'AI Code Studio', arq: 'ai-code-studio.html', desc: 'Chat com várias IAs, memória e editor de código.' },
    { id: 'projetolab', icone: '🧪', nome: 'Projeto Lab', arq: 'projeto-lab.html', desc: 'O laboratório antigo do Claude.' },
    { id: 'replicador', icone: '🧬', nome: 'Replicador de Projeto', arq: 'replicador.html', desc: 'Replica a estrutura de um projeto.' },
    { id: 'iara', icone: '🌊', nome: 'Iara Suite', arq: 'iara-suite.html', desc: 'Code Editor · APK Builder · Site Extractor.' },
    { id: 'juntador', icone: '🧷', nome: 'Juntador de Arquivos', arq: 'juntador.html', desc: 'Junta arquivos.' },
  ];
  // onde: 'pc' = janela do Windows; 'termux' = Termux do celular; 'replit' = só baixar (roda no Replit)
  const KITS = [
    { icone: '🟢', nome: 'Servidorzinho', arq: 'servir.py', onde: ['pc', 'termux'], desc: 'Abre qualquer app montado como o Replit abre (python servir.py PASTA).' },
    { icone: '🧩', nome: 'Juntar (Python)', arq: 'juntar.py', onde: ['pc', 'termux'], desc: 'Projeto em pedaços → HTML único. 💡 Agora também tem sem Python: ✂️ Dividir e Juntar, aqui em cima.' },
    { icone: '📱', nome: 'Organizador do Celular', arq: 'organizar.py', onde: ['termux'], desc: 'Só no Termux: acha repetidos no celular inteiro; só apaga quando você escreve APAGAR.' },
    { icone: '📦', nome: 'Kit do Replit', arq: 'kit-replit.cjs', onde: ['replit'], desc: 'Roda DENTRO do Replit (Shell: node kit-replit.cjs 5): relatório, pacote limpo, build.' },
  ];
  let aberta = '';
  const el = () => $('#panel-ferramentas');
  const achar = (id) => FERR.concat(ATALHOS, SEUS).find((x) => x.id === id);
  const cartao = (f) => '<button class="ferr-card" data-abrir="' + f.id + '"><span class="ferr-ic">' + f.icone + '</span><b>' + esc(f.nome) + '</b><small>' + esc(f.desc) + '</small></button>';
  // o programa do PC (Electron) — pode estar na janela de cima (o jurídico)
  const PC = () => { let w = window; try { for (let i = 0; i < 5; i++) { if (w.miniskPC) return w.miniskPC; if (w.parent === w) break; w = w.parent; } } catch (e) {} return null; };
  const termuxLigado = () => !!(window.LabTermux && window.LabTermux.ligado);

  function botoesKit(k) {
    const b = [], pc = PC();
    if (k.onde.includes('pc') && pc && pc.rodarKit) b.push('<button class="btn s p" data-rodar-pc="' + esc(k.arq) + '">▶ Rodar no PC</button>');
    if (k.onde.includes('termux') && !pc) b.push('<button class="btn s p" data-rodar-termux="' + esc(k.arq) + '">▶ Rodar no Termux</button>');
    b.push('<button class="btn s" data-kit="' + esc(k.arq) + '">⤓ Baixar</button>');
    return b.join('');
  }
  function tela() {
    const e = el(); if (!e) return;
    if (aberta) return abrir(aberta);
    e.innerHTML =
      '<div class="card"><h2>🧰 Ferramentas</h2><p class="muted">As suas ferramentas, todas aqui dentro. Cada uma guarda os próprios dados.</p></div>' +
      '<div class="ferr-grade">' + FERR.map(cartao).join('') + '</div>' +
      '<h3 class="ferr-grupo">🔗 Do jurídico (o mesmo arquivo — não é cópia)</h3>' +
      '<div class="ferr-grade">' + ATALHOS.map(cartao).join('') + '</div>' +
      '<h3 class="ferr-grupo">📂 Seus códigos (do jeito que vieram)</h3>' +
      '<div class="ferr-grade">' + SEUS.map(cartao).join('') + '</div>' +
      '<h3 class="ferr-grupo">🧳 Kits (rodam fora do navegador)</h3>' +
      '<p class="muted pequeno">' + (PC() ? '💻 Você está no programa do PC: <b>▶ Rodar no PC</b> abre uma janela preta do Windows já rodando o kit (na pasta C:\\Mini-SK\\kits). Se faltar o Python, ele avisa como instalar.' : '📱 No celular: <b>▶ Rodar no Termux</b> manda o kit para o Termux e roda (conecte antes na aba 💻 Terminal). Dividir e juntar já não precisam de Termux: use ✂️ Dividir e Juntar.') + '</p>' +
      '<div class="ferr-kits">' + KITS.map((k) => '<div class="ferr-kit"><span class="ferr-ic">' + k.icone + '</span><div><b>' + esc(k.nome) + '</b> <code>' + esc(k.arq) + '</code><br><small class="muted">' + esc(k.desc) + '</small></div><div class="linha">' + botoesKit(k) + '</div></div>').join('') + '</div>';
  }
  function abrir(id) {
    const f = achar(id); if (!f) { aberta = ''; return tela(); }
    aberta = id;
    el().innerHTML = '<div class="linha ferr-barra"><button class="btn" data-voltar="1">← Ferramentas</button><b>' + f.icone + ' ' + esc(f.nome) + '</b><span class="cresce"></span><button class="btn s" data-propria="' + f.id + '">↗ Tela própria</button></div>' +
      '<iframe class="ferr-quadro" title="' + esc(f.nome) + '" src="ferramentas/' + f.arq + '" allow="microphone; camera; clipboard-read; clipboard-write; fullscreen; autoplay; web-share"></iframe>';
  }
  async function lerKit(arq) { const r = await fetch('kits/' + arq); if (!r.ok) throw new Error('não achei ' + arq); return r; }
  async function kit(arq) {
    try { LB.baixar(arq, await (await lerKit(arq)).blob()); }
    catch (e) { LB.aviso('⚠ ' + e.message + ' (abra o Laboratório pelo jurídico)', 'erro'); }
  }
  async function rodarPC(arq) {
    try { const r = await PC().rodarKit(arq); LB.aviso(r === 'ok' ? '▶ Abri a janela do Windows rodando ' + arq + '.' : String(r), r === 'ok' ? 'ok' : 'erro'); }
    catch (e) { LB.aviso('⚠ ' + e.message, 'erro'); }
  }
  async function rodarTermux(arq) {
    if (!termuxLigado()) { LB.aviso('Primeiro conecte o Termux na aba 💻 Terminal (botão 🔌 Conectar). Depois volte e toque ▶ de novo.', 'erro'); if (LB.irAba) LB.irAba('terminal'); return; }
    try {
      const txt = await (await lerKit(arq)).text();
      const u8 = new TextEncoder().encode(txt); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
      const b64 = btoa(s);
      const run = arq.endsWith('.py') ? 'command -v python >/dev/null || pkg install -y python; python ~/kits/' + arq : 'command -v node >/dev/null || pkg install -y nodejs-lts; node ~/kits/' + arq;
      // manda em pedaços para o Termux não engasgar
      const T = window.LabTermux;
      T.enviarTexto('mkdir -p ~/kits; : > ~/kits/' + arq + '.b64\r');
      for (let i = 0; i < b64.length; i += 3000) T.enviarTexto("printf %s '" + b64.slice(i, i + 3000) + "' >> ~/kits/" + arq + '.b64\r');
      T.enviarTexto('base64 -d ~/kits/' + arq + '.b64 > ~/kits/' + arq + ' && rm ~/kits/' + arq + '.b64 && clear && echo "✅ ' + arq + ' em ~/kits" && ' + run + '\r');
      LB.aviso('▶ Mandei ' + arq + ' para o Termux. Veja na aba 💻 Terminal.', 'ok'); if (LB.irAba) LB.irAba('terminal');
    } catch (e) { LB.aviso('⚠ ' + e.message, 'erro'); }
  }
  document.addEventListener('click', (e) => {
    const box = el(); if (!box || !box.contains(e.target)) return;
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.abrir) abrir(b.dataset.abrir);
    if (b.dataset.voltar) { aberta = ''; tela(); }
    if (b.dataset.propria) window.open('ferramentas/' + achar(b.dataset.propria).arq, '_blank');
    if (b.dataset.kit) kit(b.dataset.kit);
    if (b.dataset.rodarPc) rodarPC(b.dataset.rodarPc);
    if (b.dataset.rodarTermux) rodarTermux(b.dataset.rodarTermux);
  });
  window.addEventListener('lab-aba', (e) => { if (e.detail === 'ferramentas' && !el().innerHTML) tela(); });
  LB.ferramentas = { tela, abrir, lista: FERR.concat(ATALHOS, SEUS), KITS };
})(window.LB);
