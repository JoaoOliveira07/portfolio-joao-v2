# O Jopes — portfolio-joao-v2

Portfólio de **João Paulo Oliveira**, engenheiro backend em Blumenau (SC), em forma de jornal.
Inclui o **JOPES.EXE** (o currículo como jogo 3D) em [`rpg/`](rpg/).

- Projetos como reportagens, com infográficos de arquitetura
- Entrevista, carreira como pregão da "ação JPO3", classificados, palavra cruzada e cartas de colegas
- Edição brasileira e internacional (PT/EN) e versão para impressão
- HTML, CSS e JavaScript puros: sem framework e sem build

## Página inicial nova (dez/2026)

A página inicial (`index.html`) é o portfólio profissional, em português e inglês (botão PT/EN no menu, `?lang=en`
ou o idioma do navegador; a escolha fica salva). Tem casos técnicos com sete demos, experiência, stack, projetos e as
cinco recomendações completas. Textos fixos: atributo `data-t` no HTML, com a versão em inglês no objeto `EN` do
`<script>`. Textos gerados: pares `[pt, en]` nas listas `projects`, `rules`, `items` e `S.quips`. As recomendações
vêm de `data/edicao.json` (copiadas para `TESTI`). O jornal continua em `jornal.html`.

Cada projeto abre a matéria do jornal pelo `slug` (ou a `url`, se tiver). Projetos com `dg:1` usam o diagrama
`img/diagramas/<slug>.<pt|en>.svg`, gerado a partir de `data/profissionais.json` com `node tools/gerar-diagramas.js`. Logo: `img/logo.svg` (também em `favicon.ico` e
`apple-touch-icon.png`). A prévia de compartilhamento é `img/og-portfolio.jpg`, capturada de `tools/og-portfolio.html` em 1200×630.

## Rodar localmente

```
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Abra http://localhost:5500 (o site lê os dados com `fetch`, então não funciona abrindo o `index.html` direto).

## Onde editar

| O quê | Arquivo |
|---|---|
| Projetos profissionais (versão pública, sem dados internos) | `data/profissionais.json` |
| Perfil, carreira, skills, cartas e projetos pessoais (a duração do cargo atual é calculada sozinha) | `data/edicao.json` |
| Entrevista (mude `draft` para `false` quando aprovar as respostas) | `data/entrevista.json` |
| Manchetes, textos de jornal, cruzadinha, PT/EN | `i18n.js` |
| CVs em PDF | `tools/cv.html` → `tools/gerar-cv.ps1` |

Depois de mudar projetos ou infográficos, regenere o que o jogo e a prévia de compartilhamento usam
(com o `serve.ps1` rodando):

```
powershell -ExecutionPolicy Bypass -File tools\gerar-imagens.ps1
powershell -ExecutionPolicy Bypass -File tools\gerar-dados-rpg.ps1
```

## Jogo (JOPES.EXE)

- `rpg/index.html` ficou só com a marcação; os estilos estão em `rpg/game.css` e a lógica em `rpg/game.js`
  (jogador, carros, helicóptero, HUD, câmera, tour, clima e o loop). `city.js` gera a cidade, `world3d.js` desenha
  prédios e chão em 3D e `vehicles.js` os veículos.
- Sombras: o chão é renderizado uma vez com a sombra real de cada prédio, árvore e outdoor, conforme a hora do dia
  (`addShadows` em `world3d.js`). Abra com `?noshadows` para comparar.
- Traço: cada prédio ganha uma linha fina de ilustração técnica nas quinas e na silhueta (`makeOutliner` em
  `world3d.js`; cor por período em `LINE`). Abra com `?nolines` para comparar. Sombras nos prédios e traço ficam
  desligados no celular.
- Movimento: a pé há aceleração curta, joystick analógico no celular e clique/toque no chão para andar até o ponto;
  a câmera olha um pouco à frente e a rodinha do mouse dá zoom; no carro, Espaço é o freio de mão.
- Pedestres existem mas estão desligados (abra com `?peds` para ver).
- `rpg/plus.js`: cafés para coletar, a entrega expressa de carro (rota em `ROUTE`, medalhas em `MEDALS`), o "+XP" flutuante e o confete do 100%.
- Os modelos `.glb` em `rpg/assets/garage` e `rpg/assets/models` estão comprimidos com meshopt (metade do tamanho).
  Ao adicionar um modelo novo, comprima antes de publicar:

```
npx @gltf-transform/cli meshopt modelo.glb modelo.glb --level medium
```

## Publicar

No ar em **https://www.jopes.com.br**, pela Vercel (projeto ligado a este repositório: cada push na `main` publica).
O `vercel.json` marca o site como estático (sem build) e redireciona os endereços do portfólio antigo
(`/pt/about`, `/pt/projects/...`) para as seções do jornal; `/en` abre a página inicial em inglês.

Se o endereço mudar, atualize `og:url`, `og:image` e `canonical` no `index.html` e o link em `tools/cv.html`.

O contador de visitas usa o serviço gratuito [abacus.jasoncameron.dev](https://abacus.jasoncameron.dev) (sem dados pessoais).

## Skills para agentes de IA

Em `.claude/skills/` (lista e versões em `skills-lock.json`; o `.vercelignore` impede que vão para o site):

- `web-quality-audit`, `performance`, `core-web-vitals`, `accessibility`, `seo`, `best-practices` (addyosmani/web-quality-skills)
- `web-design-guidelines` (vercel-labs/agent-skills)
- `threejs-*` (cloudai-x/threejs-skills) e `three-js` (noklip-io/agent-skills), para o JOPES.EXE

Atualizar: `npx skills update`
