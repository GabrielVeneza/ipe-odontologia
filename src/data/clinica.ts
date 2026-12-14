export const clinica = {
  nome: 'Ipê Odontologia',
  endereco: 'Rua Silva Rabelo, 210, sala 304',
  bairro: 'Méier, Rio de Janeiro',
  referencia: '5 minutos a pé da estação Méier do trem',
  telefone: '(21) 2000-0000',
  // Demonstração: abre o WhatsApp sem número fixo, com a mensagem pronta.
  whatsappBase: 'https://wa.me/?text=',
  horarios: [
    { dias: 'Segunda a sexta', horas: '8h às 19h' },
    { dias: 'Sábado', horas: '8h às 13h' },
    { dias: 'Domingo e feriado', horas: 'Fechado' },
  ],
}

export type Periodo = 'manhã' | 'tarde' | 'sábado'

export const periodos: { id: Periodo; rotulo: string; detalhe: string }[] = [
  { id: 'manhã', rotulo: 'De manhã', detalhe: '8h às 12h' },
  { id: 'tarde', rotulo: 'À tarde', detalhe: '13h às 19h' },
  { id: 'sábado', rotulo: 'No sábado', detalhe: '8h às 13h' },
]

export function linkWhatsApp(periodo?: Periodo) {
  const quando = periodo
    ? periodo === 'sábado'
      ? ' Prefiro no sábado.'
      : ` Prefiro horário de ${periodo}.`
    : ''
  const texto = `Olá, Ipê Odontologia! Gostaria de marcar uma consulta.${quando}`
  return clinica.whatsappBase + encodeURIComponent(texto)
}

export const tratamentos = [
  { nome: 'Avaliação e limpeza', para: 'Todas as idades', tempo: '40 min', nota: 'O ponto de partida. Conferimos dente por dente e explicamos o que precisa ser feito, sem pressa.' },
  { nome: 'Dentista infantil', para: 'Do primeiro dente aos 12 anos', tempo: '30 min', nota: 'Consulta com brincadeira antes do motorzinho. Os pais acompanham tudo de perto.' },
  { nome: 'Restauração', para: 'Cárie e dente lascado', tempo: '30 a 60 min', nota: 'Resina da cor do dente, feita com anestesia quando precisa.' },
  { nome: 'Canal', para: 'Dor forte ou dente escurecido', tempo: '1 a 2 sessões', nota: 'Feito com anestesia e aparelho que mede o canal. Na maioria dos casos, sem dor durante o tratamento.' },
  { nome: 'Aparelho', para: 'Crianças, jovens e adultos', tempo: 'Manutenção mensal', nota: 'Aparelho fixo ou alinhador transparente, com a revisão marcada no mesmo dia todo mês.' },
  { nome: 'Clareamento', para: 'Adultos', tempo: 'Em casa, 3 semanas', nota: 'Moldeira feita sob medida e gel para usar em casa, com acompanhamento.' },
]

export const equipe = [
  { nome: 'Dra. Marta Ribeiro Soares', iniciais: 'MR', area: 'Clínica geral e prótese', cro: 'CRO-RJ 00.000', desde: 'Fundou a clínica', texto: 'Atende famílias inteiras há anos e conhece os pacientes pelo nome.' },
  { nome: 'Dra. Lívia Andrade', iniciais: 'LA', area: 'Dentista infantil', cro: 'CRO-RJ 00.001', desde: 'Odontopediatra', texto: 'Cuida dos pequenos desde o primeiro dente, com paciência para quem tem medo.' },
  { nome: 'Dr. Caio Nogueira', iniciais: 'CN', area: 'Canal', cro: 'CRO-RJ 00.002', desde: 'Endodontista', texto: 'Resolve a dor de dente e salva o dente sempre que dá.' },
  { nome: 'Dra. Renata Freitas', iniciais: 'RF', area: 'Aparelho e alinhadores', cro: 'CRO-RJ 00.003', desde: 'Ortodontista', texto: 'Acompanha o tratamento de aparelho do começo ao fim.' },
]

export const convenios = [
  'Amil Dental',
  'Bradesco Dental',
  'OdontoPrev',
  'SulAmérica Odonto',
  'Porto Seguro Odonto',
  'Unimed Odonto',
  'MetLife',
  'Particular',
]

export const duvidas = [
  { p: 'Vai doer?', r: 'Usamos anestesia sempre que o procedimento pode incomodar, e antes aplicamos um gel para a picada não doer. Se você tem medo de dentista, avise na hora de marcar: a consulta é mais longa, explicamos cada passo e você pode pedir para parar quando quiser.' },
  { p: 'Meu convênio cobre?', r: 'Os planos da lista acima cobrem a avaliação, a limpeza, as restaurações e o canal. Aparelho e clareamento dependem do seu plano. Mande a foto da carteirinha pelo WhatsApp e respondemos no mesmo dia.' },
  { p: 'Quanto custa a consulta particular?', r: 'Passamos o valor pelo WhatsApp antes de marcar, e depois da avaliação você recebe um orçamento por escrito, com as opções de pagamento. Nada é feito sem você aprovar.' },
  { p: 'Com que idade levo meu filho pela primeira vez?', r: 'Quando nascer o primeiro dente, ou até o primeiro aniversário. A primeira consulta é curta, serve para a criança conhecer o consultório e para orientar os pais sobre escovação e mamadeira.' },
  { p: 'Atendem urgência?', r: 'Sim, no horário de funcionamento. Se a dor começou hoje, mande mensagem dizendo que é urgência e encaixamos você no mesmo dia sempre que possível.' },
  { p: 'Tem acessibilidade?', r: 'O prédio tem elevador e rampa na entrada, e a sala fica no 3º andar. Se precisar de ajuda para chegar, é só avisar que alguém da equipe desce para te buscar.' },
]
