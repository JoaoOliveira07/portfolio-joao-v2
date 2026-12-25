// Gera os diagramas dos cartões de projeto da página inicial, a partir de data/profissionais.json.
// Uso, na raiz do projeto:  node tools/gerar-diagramas.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'img', 'diagramas');
const SLUGS = ['backend-ecommerce', 'integracao-erp', 'api-sync', 'infra-aws'];
global.window = {};
require(path.join(root, 'diagram.js'));
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// paleta da página inicial
const css = `text{font-family:Geist,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
.dg-box{fill:#fff;stroke:#c3c8d1;stroke-width:1.5}.dg-main{fill:#1f4fd8;stroke:#1f4fd8}.dg-note{fill:none;stroke:#1f4fd8;stroke-dasharray:5 4}
.dg-thin{stroke:#c3c8d1;stroke-width:2;stroke-linecap:round}.dg-group{fill:#eef4ff;stroke:#b9c8f3;stroke-width:1.2;stroke-dasharray:6 5}
.dg-glabel{font-size:14px;fill:#4b5563}.dg-edge{stroke:#6b7280;stroke-width:1.6}.dg-arrow{fill:#6b7280}
.dg-label{font-weight:600;font-size:18px;fill:#111418;text-anchor:middle}.dg-sub{font-size:13.5px;fill:#4b5563;text-anchor:middle}.dg-inv{fill:#fff}
.dg-elabel{font-size:13px;fill:#1f4fd8;text-anchor:middle;paint-order:stroke;stroke:#f6f7f9;stroke-width:5px}.dg-title{display:none}`;
const list = JSON.parse(fs.readFileSync(path.join(root, 'data', 'profissionais.json'), 'utf8'));
// ajustes de posição só para o cartão (o jornal usa o original)
const TWEAK = {
  'backend-ecommerce': (d) => { for (const n of d.nodes) if (n.y === 70) n.w = 138; },
  'api-sync': (d) => { for (const n of d.nodes) { if (n.id === 'rd') n.y = 205; if (n.id === 'app') n.y = 320; if (n.id === 'src') n.w = 170; if (n.id === 'src') n.x = 535; } },
  'infra-aws': (d) => { d.groups[0].h = 130; },
};
fs.mkdirSync(out, { recursive: true });
for (const slug of SLUGS) for (const lang of ['pt', 'en']) {
  const p = structuredClone(list.find((x) => x.slug === slug));
  if (TWEAK[slug]) TWEAK[slug](p.diagram);
  const L = (v) => (v && typeof v === 'object' ? v[lang] ?? v.pt : v);
  const html = window.renderDiagram({ ...p, title: L(p.title) }, { L, t: () => '', esc });
  const down = (g) => g.replace(/(<text[^>]* y=")([\d.]+)/g, (m, a, y) => a + (+y + 7)); // desce o texto dos cilindros
  const svg = html.slice(html.indexOf('<svg'), html.indexOf('</svg>') + 6)
    .replace(/<g>(?:(?!<\/g>).)*<ellipse(?:(?!<\/g>).)*<\/g>/g, down)
    .replace(/(class="dg-glabel"[^>]* y=")280/, '$1384') // infra: rótulo embaixo, fora das setas
    .replace('<svg viewBox="0 0 640 400"', '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"')
    .replace(/(<svg[^>]*>)/, `$1<style>${css}</style><rect width="640" height="400" fill="#f6f7f9"/>`);
  fs.writeFileSync(path.join(out, `${slug}.${lang}.svg`), svg);
}
console.log('ok', SLUGS.length * 2, 'diagramas em img/diagramas');
