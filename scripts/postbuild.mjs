import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

/**
 * Gera cópias do index.html para as rotas do SPA, como diretório + index.html
 * (ex: dist/admin/index.html serve nativamente em /admin e /admin/).
 *
 * Por quê não usar `_redirects` com status 200 para isso: o Cloudflare Pages
 * aplica seu próprio "clean URLs" (remove `.html`, adiciona barra final) em
 * cima do arquivo de destino da regra, e isso conflita com a reescrita —
 * o resultado observado foi um 308 permanente de volta para o mesmo caminho.
 * Servir cada rota como diretório com `index.html` é o padrão nativamente
 * suportado (mesmo mecanismo da rota `/`) e não sofre esse problema.
 */
const origem = 'dist/index.html'
if (!existsSync(origem)) {
  console.error('postbuild: dist/index.html não encontrado — rode `vite build` antes.')
  process.exit(1)
}

const base = readFileSync(origem, 'utf8')
const variante = (nome) => base.replace('</head>', `<!-- rota:${nome} --></head>`)

// Ajustes de SEO por rota no HTML estático (o que o Google lê antes do JavaScript).
const local = (rota, titulo, descricao) => (html) =>
  html
    .replace(/<title>[^<]*<\/title>/, `<title>${titulo}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${descricao}$2`)
    .replace('href="https://fluxocertoconsultoria.com.br/" />', `href="https://fluxocertoconsultoria.com.br/${rota}" />`)

const ajustes = {
  'bpo-financeiro-mogi-das-cruzes': local(
    'bpo-financeiro-mogi-das-cruzes',
    'BPO financeiro em Mogi das Cruzes | Fluxo Certo Consultoria',
    'BPO financeiro em Mogi das Cruzes e no Alto Tietê: contas a pagar e a receber, conciliação, fluxo de caixa e DRE gerencial todo mês. Escritório na Vila Mogilar.',
  ),
  'gestao-financeira-hoteis-pousadas-alto-tiete': local(
    'gestao-financeira-hoteis-pousadas-alto-tiete',
    'Gestão financeira para hotéis e pousadas no Alto Tietê | Fluxo Certo',
    'Gestão financeira, BPO e controladoria para hotéis e pousadas em Mogi das Cruzes e no Alto Tietê: diária média, ocupação, custos e fluxo de caixa na sazonalidade.',
  ),
  admin: (html) =>
    html
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
      .replace('</head>', '<meta name="robots" content="noindex, nofollow" /></head>'),
  mentoria: (html) =>
    html
      .replace(/<title>[^<]*<\/title>/, '<title>Mentoria Do Caos ao Lucro | Fluxo Certo</title>')
      .replace(
        /(<meta\s+name="description"\s+content=")[^"]*(")/,
        '$1Descubra em 2 horas se o seu hotel realmente tem lucro. Mentoria Do Caos ao Lucro, com diagnóstico financeiro, fluxo de caixa com DRE e plano de ação.$2',
      )
      .replace('href="https://fluxocertoconsultoria.com.br/" />', 'href="https://fluxocertoconsultoria.com.br/mentoria" />'),
  'politica-de-privacidade': (html) =>
    html
      .replace(/<title>[^<]*<\/title>/, '<title>Política de Privacidade | Fluxo Certo</title>')
      .replace(
        /(<meta\s+name="description"\s+content=")[^"]*(")/,
        '$1Como a Fluxo Certo Soluções Financeiras trata os dados pessoais de quem visita o site e entra em contato.$2',
      )
      .replace('href="https://fluxocertoconsultoria.com.br/" />', 'href="https://fluxocertoconsultoria.com.br/politica-de-privacidade" />'),
}

for (const rota of ['admin', 'mentoria', 'politica-de-privacidade', 'bpo-financeiro-mogi-das-cruzes', 'gestao-financeira-hoteis-pousadas-alto-tiete']) {
  mkdirSync(`dist/${rota}`, { recursive: true })
  writeFileSync(`dist/${rota}/index.html`, ajustes[rota](variante(rota)))
}

// 404.html é o nome reservado que o Pages usa para caminhos sem correspondência.
writeFileSync('dist/404.html', base.replace('</head>', '<meta name="robots" content="noindex" /></head>'))

console.log('postbuild: admin, mentoria, politica-de-privacidade e 404 gerados')
