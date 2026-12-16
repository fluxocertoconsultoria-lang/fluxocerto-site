import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { useContent } from '../lib/ContentContext.jsx'

/**
 * Páginas locais de SEO (Google Maps + busca orgânica).
 * Cada página fala de um serviço + região e repete nome, endereço e telefone
 * exatamente como estão no Perfil da Empresa no Google.
 */

const ENDERECO = 'Av. Pref. Carlos Ferreira Lopes, 703 - Sala 809, Vila Mogilar, Mogi das Cruzes - SP, 08773-490'
const TELEFONE = '(11) 97557-8387'
const MAPS_LINK = 'https://maps.google.com/?cid=13653364629187320920'
const MAPS_EMBED =
  'https://www.google.com/maps?q=Fluxo+Certo+Consultoria,+Av.+Pref.+Carlos+Ferreira+Lopes,+703,+Mogi+das+Cruzes+-+SP&output=embed'
const CIDADES = ['Mogi das Cruzes', 'Suzano', 'Itaquaquecetuba', 'Poá', 'Ferraz de Vasconcelos', 'Arujá', 'Guararema', 'Biritiba Mirim', 'Salesópolis']

export const PAGINAS_LOCAIS = {
  'bpo-financeiro-mogi-das-cruzes': {
    seoTitulo: 'BPO financeiro em Mogi das Cruzes | Fluxo Certo Consultoria',
    seoDescricao:
      'BPO financeiro em Mogi das Cruzes e no Alto Tietê: contas a pagar e a receber, conciliação, fluxo de caixa e DRE gerencial todo mês. Escritório na Vila Mogilar.',
    eyebrow: 'BPO financeiro · Mogi das Cruzes',
    titulo: 'BPO financeiro em Mogi das Cruzes para quem quer parar de apagar incêndio no caixa',
    intro: [
      'O BPO financeiro é quando a sua rotina financeira passa a ser feita por uma equipe especializada: pagar, receber, conciliar e fechar o mês. Você continua decidindo, mas com números em dia na mão.',
      'A Fluxo Certo atende empresas de Mogi das Cruzes e de todo o Alto Tietê a partir do nosso escritório na Vila Mogilar, com reuniões presenciais ou on-line.',
    ],
    entregasTitulo: 'O que fazemos no dia a dia',
    entregas: [
      ['Contas a pagar e a receber', 'Lançamento, agenda de pagamentos e cobrança, para nada vencer esquecido.'],
      ['Conciliação bancária', 'Extrato batendo com o sistema, conta por conta, toda semana.'],
      ['Fluxo de caixa projetado', 'Você enxerga as próximas semanas antes de elas chegarem.'],
      ['DRE gerencial mensal', 'Quanto entrou, quanto custou e quanto sobrou de verdade, separado por área.'],
      ['Reunião de resultado', 'Uma conversa por mês para olhar os números e decidir o próximo passo.'],
      ['Organização de documentos', 'Notas, boletos e comprovantes no lugar certo para a contabilidade.'],
    ],
    paraQuemTitulo: 'Para quem é',
    paraQuem: [
      'Hotéis e pousadas',
      'Restaurantes e negócios de alimentação',
      'Comércio',
      'Empresas de serviços',
      'Escolas particulares',
    ],
    perguntas: [
      ['O BPO financeiro substitui a contabilidade?', 'Não. A contabilidade cuida das obrigações fiscais e contábeis. O BPO cuida da rotina financeira e da informação para decidir. Trabalhamos junto com o seu contador.'],
      ['Preciso ir até o escritório?', 'Não. O dia a dia é feito on-line, com acesso ao seu banco e sistema conforme você autorizar. As reuniões podem ser na nossa sala, na sua empresa ou por vídeo.'],
      ['Vocês trabalham com investimentos?', 'Não. Nosso trabalho é gestão financeira da empresa: caixa, custos, margem e indicadores. Não indicamos aplicações nem produtos financeiros.'],
      ['Por onde começa?', 'Por uma conversa para entender o seu momento. Se fizer sentido, montamos um diagnóstico do financeiro antes de assumir a rotina.'],
    ],
    outra: { href: '/gestao-financeira-hoteis-pousadas-alto-tiete', texto: 'Gestão financeira para hotéis e pousadas no Alto Tietê' },
    whatsTexto: 'Olá! Vi a página de BPO financeiro em Mogi das Cruzes e quero conversar sobre o financeiro da minha empresa.',
  },
  'gestao-financeira-hoteis-pousadas-alto-tiete': {
    seoTitulo: 'Gestão financeira para hotéis e pousadas no Alto Tietê | Fluxo Certo',
    seoDescricao:
      'Gestão financeira, BPO e controladoria para hotéis e pousadas em Mogi das Cruzes e no Alto Tietê: diária média, ocupação, custos e fluxo de caixa na sazonalidade.',
    eyebrow: 'Hotelaria · Alto Tietê',
    titulo: 'Gestão financeira para hotéis e pousadas no Alto Tietê',
    intro: [
      'Hotel cheio não é sinônimo de caixa sobrando. Diária mal calculada, faturamento parado, cobrança atrasada e custo de alimentos sem controle comem a margem sem ninguém perceber.',
      'A Fluxo Certo nasceu da hotelaria: Graziela Souza, fundadora, passou 21 anos no setor, 19 deles dentro de uma das maiores redes hoteleiras do mundo. Hoje atendemos hotéis e pousadas de Mogi das Cruzes, do Alto Tietê e de outras regiões.',
    ],
    entregasTitulo: 'Como ajudamos o seu hotel ou pousada',
    entregas: [
      ['Fluxo de caixa para a sazonalidade', 'Planejar a baixa temporada enquanto a alta ainda está acontecendo.'],
      ['Diária média e ocupação na ponta do lápis', 'Indicadores como diária média e RevPAR explicados de forma simples e usados para decidir preço.'],
      ['Faturamento e cobrança em dia', 'Contas de empresas e agências faturadas e cobradas no prazo, sem dinheiro parado.'],
      ['Custo de alimentos e bebidas', 'Controle do custo do café da manhã, restaurante e eventos para proteger a margem.'],
      ['DRE por departamento', 'Hospedagem, alimentos e bebidas e eventos com resultado separado.'],
      ['BPO financeiro e controladoria', 'A rotina financeira feita pela nossa equipe, com reunião de resultado todo mês.'],
    ],
    paraQuemTitulo: 'Atendemos',
    paraQuem: ['Pousadas', 'Hotéis independentes', 'Hotéis de rede e franquias', 'Hotéis com restaurante e eventos', 'Hostels e chalés'],
    perguntas: [
      ['Atendem só hotéis da região?', 'Não. O escritório fica em Mogi das Cruzes e atendemos presencialmente o Alto Tietê, mas o acompanhamento financeiro funciona on-line para hotéis e pousadas de todo o Brasil.'],
      ['Precisa trocar o sistema do hotel?', 'Não. Trabalhamos com o sistema que você já usa e organizamos a informação a partir dele.'],
      ['Vocês fazem a contabilidade do hotel?', 'Não. Fazemos a gestão financeira e trabalhamos junto com o contador do hotel.'],
      ['Por onde começa?', 'Por uma conversa para entender o momento do hotel. Se fizer sentido, começamos com um diagnóstico financeiro.'],
    ],
    outra: { href: '/bpo-financeiro-mogi-das-cruzes', texto: 'BPO financeiro em Mogi das Cruzes' },
    whatsTexto: 'Olá! Vi a página de gestão financeira para hotéis e pousadas e quero conversar sobre o financeiro do meu hotel.',
  },
}

export default function PaginaLocal({ slug }) {
  const { contato } = useContent()
  const p = PAGINAS_LOCAIS[slug]
  const whats = `${contato?.whatsappHref || 'https://wa.me/5511975578387'}?text=${encodeURIComponent(p.whatsTexto)}`

  return (
    <>
      <Seo titulo={p.seoTitulo} descricao={p.seoDescricao} />

      <section className="bg-panel py-16 md:py-24">
        <div className="container-fc max-w-4xl">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="mt-4 text-[34px] leading-tight sm:text-[46px]">{p.titulo}</h1>
          {p.intro.map((t, i) => (
            <p key={i} className="mt-5 text-[18px] leading-relaxed">
              {t}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whats} className="btn-primary" target="_blank" rel="noopener">
              Conversar pelo WhatsApp
            </a>
            <a href={MAPS_LINK} className="btn-ghost !border-white/25 !text-white hover:!border-accent hover:!text-accent" target="_blank" rel="noopener">
              Ver no Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-fc">
          <h2 className="text-[28px] sm:text-[34px]">{p.entregasTitulo}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {p.entregas.map(([t, d]) => (
              <div key={t} className="card">
                <h3 className="text-[19px]">{t}</h3>
                <p className="mt-3 text-[16px] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel py-16 md:py-20">
        <div className="container-fc grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-[26px] sm:text-[30px]">{p.paraQuemTitulo}</h2>
            <ul className="mt-6 list-disc space-y-2 pl-6 text-[17px]">
              {p.paraQuem.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[26px] sm:text-[30px]">Onde atendemos</h2>
            <p className="mt-6 text-[17px] leading-relaxed">
              Presencialmente em {CIDADES.slice(0, -1).join(', ')} e {CIDADES[CIDADES.length - 1]}. On-line para todo o Brasil.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-fc max-w-3xl">
          <h2 className="text-[28px] sm:text-[34px]">Perguntas frequentes</h2>
          <div className="mt-8 space-y-8">
            {p.perguntas.map(([q, r]) => (
              <div key={q}>
                <h3 className="text-[19px]">{q}</h3>
                <p className="mt-2 text-[17px] leading-relaxed">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel py-16 md:py-20">
        <div className="container-fc grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">Nosso escritório</p>
            <h2 className="mt-3 text-[26px] sm:text-[30px]">Fluxo Certo Consultoria</h2>
            <p className="mt-5 text-[17px] leading-relaxed">{ENDERECO}</p>
            <p className="mt-2 text-[17px]">WhatsApp: {TELEFONE}</p>
            <p className="mt-2 text-[17px]">Segunda a sexta, das 9h às 18h, com agendamento.</p>
            <p className="mt-6 text-[16px]">
              Veja também: <Link to={p.outra.href} className="text-brand underline">{p.outra.texto}</Link>
            </p>
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden border border-line">
            <iframe
              title="Mapa da Fluxo Certo Consultoria em Mogi das Cruzes"
              src={MAPS_EMBED}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
