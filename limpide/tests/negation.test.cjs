/* =====================================================================
   LIMPIDE — Tests de la négation (moteur local)
   ---------------------------------------------------------------------
   Lance : node limpide/tests/negation.test.cjs   (depuis la racine du dépôt)
   Aucune dépendance. Toutes les phrases sont fictives.

   Ce que l’on vérifie : une négation (« absence de », « pas de »,
   « aucun »…) ne vise que la constatation qui la suit. Elle ne traverse
   jamais « mais », « cependant », « toutefois », « par contre »,
   « alors que » ni « en revanche ». Une constatation positive est
   toujours expliquée; une constatation niée ne l’est jamais comme
   présente.
   ===================================================================== */
const fs = require('fs'), path = require('path'), vm = require('vm');

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['glossaire.js', 'regles.js', 'moteur.js', 'exemples.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), ctx, { filename: f });
const L = ctx.Limpide;
const { expliquer } = L.moteurInterne;

let ok = 0, echecs = 0;
function verifier(nom, condition, details) {
  if (condition) { ok++; console.log('OK     ' + nom); }
  else { echecs++; console.log('ÉCHEC  ' + nom + (details ? '\n       ' + details : '')); }
}

const clausesDe = r => r.sections.flatMap(s => s.lignes.flatMap(l => l.clauses));
function analyser(phrase, langue = 'fr') {
  const r = expliquer('CONSTATATIONS : ' + phrase, langue);
  const c = clausesDe(r);
  return {
    r, c,
    texte: c.map(x => `[${x.type}] ${x.texte}`).join('\n       '),
    // ce que l’explication présente comme décrit (règle ou phrase reprise)
    decrit: re => c.some(x => (x.type === 'regle' || x.type === 'glose') && re.test(x.texte)),
    // ce que l’explication présente comme « pas vu »
    nie: re => c.some(x => x.type === 'negation' && re.test(x.texte)),
    question: re => r.questions.some(q => re.test(q.texte))
  };
}

/* ---------- 1. Les quatre phrases du correctif ---------- */
{
  const p = 'Absence de fracture mais nodule pulmonaire solide de 5 mm.';
  const a = analyser(p);
  verifier(`« ${p} » : le nodule est expliqué`, a.decrit(/nodule pulmonaire/) && a.decrit(/5 mm/), a.texte);
  verifier(`« ${p} » : la fracture est niée`, a.nie(/fracture/), a.texte);
  verifier(`« ${p} » : le nodule n’est pas nié`, !a.nie(/nodule|pulmonaire|solide/), a.texte);
  verifier(`« ${p} » : question sur le suivi du nodule`, a.question(/nodule/), a.r.questions.map(q => q.texte).join(' | '));
}
{
  const p = 'Pas de fracture, mais petit nodule de 4 mm au lobe supérieur droit.';
  const a = analyser(p);
  verifier(`« ${p} » : le nodule est expliqué`, a.decrit(/nodule pulmonaire/) && a.decrit(/4 mm/) && a.decrit(/lobe supérieur droit/), a.texte);
  verifier(`« ${p} » : la fracture est niée`, a.nie(/fracture/), a.texte);
  verifier(`« ${p} » : le nodule n’est pas nié`, !a.nie(/nodule/), a.texte);
}
{
  const p = 'Absence d\'épanchement pleural ; nodule de 6 mm au lobe inférieur gauche.';
  const a = analyser(p);
  verifier(`« ${p} » : le nodule est expliqué`, a.decrit(/nodule pulmonaire/) && a.decrit(/6 mm/) && a.decrit(/lobe inférieur gauche/), a.texte);
  verifier(`« ${p} » : l’épanchement pleural est nié`, a.nie(/épanchement pleural/), a.texte);
  verifier(`« ${p} » : le nodule n’est pas nié`, !a.nie(/nodule/), a.texte);
}
{
  const p = 'Aucune masse suspecte, aucune microcalcification groupée.';
  const a = analyser(p);
  verifier(`« ${p} » : la masse et les microcalcifications sont niées`, a.nie(/masse suspecte/) && a.nie(/microcalcifications/), a.texte);
  verifier(`« ${p} » : rien n’est présenté comme décrit`, !a.decrit(/./), a.texte);
  verifier(`« ${p} » : aucune question sur ce qui est nié`, !a.question(/masse|microcalcification/), a.r.questions.map(q => q.texte).join(' | '));
}

/* ---------- 2. Chaque mot de contraste arrête la négation ---------- */
['mais', 'cependant', 'toutefois', 'par contre', 'alors que', 'en revanche'].forEach(mot => {
  const p = `Absence de fracture ${mot} nodule de 5 mm.`;
  const a = analyser(p);
  verifier(`« ${p} »`, a.decrit(/nodule pulmonaire/) && a.decrit(/5 mm/) && a.nie(/fracture/) && !a.nie(/nodule/), a.texte);
});
[
  'Pas de fracture mais on note un nodule de 5 mm.',
  'Absence d’épanchement pleural mais nodule de 5 mm au lobe inférieur gauche.',
  'Aucune fracture visible, cependant nodule pulmonaire de 5 mm.',
  'PAS DE FRACTURE MAIS NODULE DE 5 MM.'
].forEach(p => {
  const a = analyser(p);
  verifier(`« ${p} »`, a.decrit(/nodule pulmonaire/) && a.decrit(/5 mm/) && !a.nie(/nodule/), a.texte);
});
{
  const p = 'Aucune masse suspecte, mais microcalcifications groupées au sein gauche.';
  const a = analyser(p);
  verifier(`« ${p} » : les microcalcifications ne sont pas niées`, a.nie(/masse suspecte/) && !a.nie(/microcalcification/) && a.decrit(/microcalcification/) && a.question(/microcalcification/), a.texte);
}
{
  const p = 'Aucune anomalie sauf un kyste simple de 8 mm au sein gauche.';
  const a = analyser(p);
  verifier(`« ${p} » : le kyste est expliqué`, a.decrit(/kyste simple/) && a.nie(/anomalie/) && !a.nie(/kyste/), a.texte);
}
{
  const p = 'Pas de fracture et léger épanchement articulaire.';
  const a = analyser(p);
  verifier(`« ${p} » : l’épanchement est expliqué`, a.decrit(/épanchement articulaire/) && a.nie(/fracture/) && !a.nie(/épanchement/), a.texte);
}
{
  const p = 'Pas de nodule calcifié mais nodule solide de 5 mm au lobe supérieur droit.';
  const a = analyser(p);
  verifier(`« ${p} » : le second nodule est expliqué`, a.decrit(/nodule pulmonaire/) && a.decrit(/5 mm/) && a.decrit(/lobe supérieur droit/), a.texte);
}
{
  const p = 'Nodule de 5 mm sans calcification.';
  const a = analyser(p);
  verifier(`« ${p} » : « sans » après le nodule ne le nie pas`, a.decrit(/nodule pulmonaire/) && !a.nie(/nodule/), a.texte);
}

/* ---------- 3. Les négations en liste restent niées ---------- */
[
  ['Pas de consolidation ni d\'épanchement pleural.', [/consolidation/, /épanchement pleural/]],
  ['Absence de fracture ou de lésion osseuse agressive.', [/fracture/, /zone de l’os/]],
  ['Pas d\'autre nodule.', [/nodule/]],
  ['Pas de nodule pulmonaire solide.', [/nodule/]]
].forEach(([p, attendus]) => {
  const a = analyser(p);
  verifier(`« ${p} » : reste nié`, attendus.every(re => a.nie(re)) && !a.decrit(/./) && !a.question(/nodule|fracture|consolidation/), a.texte);
});
{
  const a = analyser('Pas de nodule pulmonaire solide.');
  verifier('« Pas de nodule pulmonaire solide. » : seul le nodule est nommé comme « pas vu »', !a.nie(/de pulmonaire|de solide/), a.texte);
}

/* ---------- 4. En anglais ---------- */
{
  const p = 'Absence de fracture mais nodule pulmonaire solide de 5 mm.';
  const a = analyser(p, 'en');
  verifier(`EN « ${p} »`, a.decrit(/lung nodule/) && a.decrit(/5 mm/) && a.nie(/fracture/) && !a.nie(/nodule/), a.texte);
}

/* ---------- 5. Les trois rapports fictifs du brief ---------- */
const rapport = id => {
  const r = expliquer(L.EXEMPLES.find(e => e.id === id).texte, 'fr');
  const c = clausesDe(r);
  return {
    r, texte: c.map(x => `[${x.type}] ${x.texte}`).join('\n       '),
    decrit: re => c.some(x => (x.type === 'regle' || x.type === 'glose') && re.test(x.texte)),
    nie: re => c.some(x => x.type === 'negation' && re.test(x.texte))
  };
};
{
  const a = rapport('thorax');
  verifier('Radiographie du thorax : consolidation et épanchement pleural niés', a.nie(/consolidation/) && a.nie(/épanchement pleural/), a.texte);
  verifier('Radiographie du thorax : poumons, cœur, hiles, diaphragme expliqués', a.decrit(/poumons/) && a.decrit(/cœur/) && a.decrit(/hiles/) && a.decrit(/diaphragme/), a.texte);
  verifier('Radiographie du thorax : conclusion sans anomalie significative', a.decrit(/ne décrit pas d’anomalie significative/), a.texte);
  verifier('Radiographie du thorax : rien de nié n’est décrit', !a.decrit(/décrit une? (?:consolidation|épanchement)/), a.texte);
}
{
  const a = rapport('genou');
  verifier('IRM du genou : déchirure du ménisque médial expliquée', a.decrit(/déchirure.*ménisque médial/), a.texte);
  verifier('IRM du genou : léger épanchement articulaire expliqué', a.decrit(/léger épanchement articulaire/), a.texte);
  verifier('IRM du genou : fracture et blessure aux ligaments niées', a.nie(/fracture/) && a.nie(/ligaments/), a.texte);
  verifier('IRM du genou : ligaments croisés et cartilage décrits comme intacts / préservés', a.decrit(/ligaments croisés/) && a.decrit(/cartilage/), a.texte);
}
{
  const a = rapport('mammo');
  verifier('Mammographie : kyste simple de 8 mm au sein gauche expliqué', a.decrit(/kyste simple de 8 mm/) && a.decrit(/sein gauche/), a.texte);
  verifier('Mammographie : masse suspecte et microcalcifications niées', a.nie(/masse suspecte/) && a.nie(/microcalcifications/), a.texte);
  verifier('Mammographie : BI-RADS 2 et dépistage habituel', a.decrit(/BI-RADS 2/) && a.decrit(/dépistage habituel/), a.texte);
  verifier('Mammographie : pas de question sur ce qui est nié', !a.r.questions.some(q => /masse|microcalcification/.test(q.texte)), a.r.questions.map(q => q.texte).join(' | '));
}

console.log(`\n${ok} OK, ${echecs} échec(s)`);
process.exit(echecs ? 1 : 0);
