/* =========================================================
   FAUNÓPOLIS — undo.js (v2.3 · refeito na v2.9)
   Desfazer (Ctrl+Z): cada construção, demolição, pintura de terreno,
   compra de lote ou ação em grupo com animais guarda SÓ o que ela mudou
   (tiles, objetos, recintos, animais, dinheiro e reputação).
   v2.9: antes o Ctrl+Z restaurava a "foto" inteira do zoológico: desfazer um
   banco colocado ontem apagava também a receita, os nascimentos e o tempo de
   vida dos animais desde então. Agora só a ação é revertida; o resto segue.
   ========================================================= */
'use strict';
(function(){
const UN = FP.Undo = {};
const TYPED = ['ground', 'owned', 'path', 'road', 'enc', 'obj'];
const MAX = 30;
let stack = [], stackG = null;

const cloneFin = t => ({inc: Object.assign({}, t.inc), exp: Object.assign({}, t.exp)});
const subCat = (a, b) => { const d = {}; new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => { const v = (b[k] || 0) - (a[k] || 0); if (v) d[k] = v; }); return d; };

/* tira a foto do estado atual (não guarda ainda) */
UN.snap = function(label){
  const G = FP.G; if (!G) return null;
  const s = {label: label || 'ação', G, day: G.day, money: G.money, rep: G.rep, today: cloneFin(G.finance.today),
    totalInc: G.finance.totalInc, totalExp: G.finance.totalExp,
    objects: Object.assign({}, G.objects), rots: {}, encs: {}, animals: new Map()};
  for (const k in G.objects) if (G.objects[k].rot !== undefined) s.rots[k] = G.objects[k].rot;
  for (const k in G.enclosures) s.encs[k] = G.enclosures[k];
  G.animals.forEach((a, i) => s.animals.set(a.id, {a, i, enc: a.enc, homeEnc: a.homeEnc, quar: a.quar, x: a.x, y: a.y}));
  TYPED.forEach(k => s[k] = G[k].slice());
  return s;
};
/* compara a foto com o estado logo após a ação e guarda só a diferença */
function finish(s){
  if (s.done) return; s.done = true;
  const G = s.G, d = {label: s.label, G, day: s.day, tiles: {}, done: true};
  TYPED.forEach(k => {
    const a = s[k], b = G[k], idx = [], old = [];
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]){ idx.push(i); old.push(a[i]); }
    if (idx.length) d.tiles[k] = [idx, old];
  });
  d.money = G.money - s.money; d.rep = G.rep - s.rep;
  d.inc = subCat(s.today.inc, G.finance.today.inc); d.exp = subCat(s.today.exp, G.finance.today.exp);
  d.totalInc = G.finance.totalInc - s.totalInc; d.totalExp = G.finance.totalExp - s.totalExp;
  d.objAdd = Object.keys(G.objects).filter(k => !s.objects[k]);
  d.objDel = Object.keys(s.objects).filter(k => !G.objects[k]).map(k => s.objects[k]);
  d.rots = Object.keys(s.rots).filter(k => G.objects[k] && G.objects[k].rot !== s.rots[k]).map(k => [k, s.rots[k]]);
  d.encAdd = Object.keys(G.enclosures).filter(k => !s.encs[k]);
  d.encDel = Object.keys(s.encs).filter(k => !G.enclosures[k]).map(k => s.encs[k]);
  const now = new Set(G.animals.map(a => a.id));
  d.aniDel = []; d.aniMove = [];
  s.animals.forEach((o, id) => {
    if (!now.has(id)) d.aniDel.push(o);
    else if (o.a.enc !== o.enc || o.a.quar !== o.quar || o.a.homeEnc !== o.homeEnc) d.aniMove.push(o);
  });
  // pincel (plantas, cercas, terreno): o relógio anda enquanto o dedo/mouse arrasta, então vale só o
  // que foi gasto na pintura — receitas, mortes e mudanças ocorridas durante o arraste não são da ação
  if (s.paint){
    d.money = -s.paint.spent; d.rep = 0; d.inc = {}; d.exp = {[s.paint.cat]: s.paint.spent}; d.totalInc = 0; d.totalExp = s.paint.spent;
    d.aniDel = []; d.aniMove = [];
  }
  // o registro da pilha passa a ser só a diferença (a foto inteira é descartada)
  Object.keys(s).forEach(k => delete s[k]);
  Object.assign(s, d);
}
/* guarda a ação na pilha (pode ser chamada antes ou depois da mudança, no mesmo clique) */
UN.commit = function(s){
  if (!s || s.G !== FP.G) return;
  if (stackG !== FP.G){ stack = []; stackG = FP.G; }
  stack.push(s);
  if (stack.length > MAX) stack.shift();
  queueMicrotask(() => finish(s));
  if (FP.UI && FP.UI.renderUndo) FP.UI.renderUndo();
};
UN.can = () => stackG === FP.G && stack.length > 0;
UN.clear = () => { stack = []; stackG = FP.G; if (FP.UI && FP.UI.renderUndo) FP.UI.renderUndo(); };
UN.undo = function(){
  const G = FP.G, W = FP.World;
  if (!UN.can()){ FP.UI.toast('Nada para desfazer.', 'info'); return false; }
  const s = stack[stack.length - 1]; finish(s);
  // um recinto criado por esta ação que já recebeu animais não pode simplesmente sumir
  const busy = s.encAdd.find(id => G.animals.some(a => String(a.enc) === id && !a.quar));
  if (busy !== undefined){ FP.UI.toast(`Não dá para desfazer: ${G.enclosures[busy].name} já tem animais. Mova-os para outro recinto antes.`, 'error'); return false; }
  stack.pop();
  for (const k in s.tiles){ const [idx, old] = s.tiles[k]; idx.forEach((i, n) => { G[k][i] = old[n]; }); }
  s.objAdd.forEach(k => delete G.objects[k]);
  s.objDel.forEach(o => { G.objects[o.id] = o; });
  s.rots.forEach(([k, r]) => { if (G.objects[k]) G.objects[k].rot = r; });
  s.encAdd.forEach(k => delete G.enclosures[k]);
  s.encDel.forEach(e => { G.enclosures[e.id] = e; });
  s.aniDel.sort((a, b) => a.i - b.i).forEach(o => { Object.assign(o.a, {enc: o.enc, homeEnc: o.homeEnc, quar: o.quar}); G.animals.splice(Math.min(o.i, G.animals.length), 0, o.a); });
  s.aniMove.forEach(o => { if (G.animals.includes(o.a)) Object.assign(o.a, {enc: o.enc, homeEnc: o.homeEnc, quar: o.quar, x: o.x, y: o.y}); });
  // dinheiro: devolve exatamente o valor da ação
  G.money -= s.money; G.rep = FP.U.clamp(G.rep - s.rep, 0, 100);
  G.finance.totalInc -= s.totalInc; G.finance.totalExp -= s.totalExp;
  if (G.day === s.day) [['inc', s.inc], ['exp', s.exp]].forEach(([k, d]) => { const t = G.finance.today[k]; for (const c in d){ t[c] = (t[c] || 0) - d[c]; if (Math.abs(t[c]) < .005) delete t[c]; } });
  Object.values(G.enclosures).forEach(e => { e.stats = null; W.recomputeEnclosure(G, e); });
  W.refreshNetwork(G);
  G.animals.forEach(a => FP.Animals.ensureInside(a));
  G.fenceVersion = (G.fenceVersion || 0) + 1;
  if (FP.Visitors.invalidate) FP.Visitors.invalidate();
  FP.Economy.computeAttraction();
  // visitantes que estavam usando algo que deixou de existir voltam a passear
  G.visitors.forEach(v => { if (v.act && v.act.obj !== undefined && !G.objects[v.act.obj]) v.act = null; });
  if (FP.Input.drag) FP.Input.drag = null;
  if (FP.UI.selected) FP.UI.closePanels();
  FP.UI.renderTop();
  FP.Audio.play('click');
  FP.UI.toast('↶ Desfeito: ' + s.label + '.', 'info');
  if (FP.UI.renderUndo) FP.UI.renderUndo();
  return true;
};
})();
