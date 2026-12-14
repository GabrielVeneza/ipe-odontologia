import { useState, type CSSProperties } from 'react'
import { Clock, MapPin, Phone, TrainFront, Accessibility, Plus } from 'lucide-react'
import { IpeMark, Stamp, WhatsIcon } from './components/Marks'
import {
  clinica,
  convenios,
  duvidas,
  equipe,
  linkWhatsApp,
  periodos,
  tratamentos,
  type Periodo,
} from './data/clinica'

function Topo({ periodo }: { periodo: Periodo | null }) {
  return (
    <header className="topo">
      <a className="topo__marca" href="#inicio" aria-label="Ipê Odontologia, início">
        <IpeMark size={30} />
        <span>Ipê Odontologia</span>
      </a>
      <nav aria-label="Seções">
        <a href="#tratamentos">Tratamentos</a>
        <a href="#criancas">Crianças</a>
        <a href="#equipe">Equipe</a>
        <a href="#convenios">Convênios</a>
        <a href="#duvidas">Dúvidas</a>
        <a href="#como-chegar">Como chegar</a>
      </nav>
      <a className="topo__zap" href={linkWhatsApp(periodo ?? undefined)} target="_blank" rel="noreferrer">
        <WhatsIcon size={18} />
        <span>Agendar</span>
      </a>
    </header>
  )
}

function Abertura({
  periodo,
  setPeriodo,
}: {
  periodo: Periodo | null
  setPeriodo: (p: Periodo) => void
}) {
  const escolhido = periodos.find((p) => p.id === periodo)

  return (
    <section className="abertura" id="inicio" aria-labelledby="titulo">
      <div className="capa">
        <h1 id="titulo" className="capa__nome">
          Ipê
          <br />
          Odontologia
        </h1>
        <p className="capa__frase">
          Dentista para a família toda, no Méier. Do primeiro dentinho ao aparelho dos avós, com
          dentistas que sabem o seu nome.
        </p>
        <a
          className="botao-zap"
          href={linkWhatsApp(periodo ?? undefined)}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsIcon />
          <span>
            {escolhido
              ? `Pedir horário ${escolhido.id === 'sábado' ? 'no sábado' : `de ${escolhido.id}`}`
              : 'Agendar pelo WhatsApp'}
          </span>
        </a>
        <p className="capa__nota">Respondemos em até 1 hora, no horário de funcionamento.</p>
        <div className="capa__serie">
          <IpeMark size={44} />
          <p>Caderneta de saúde bucal da família · Méier</p>
        </div>
      </div>

      <div className="ficha" aria-label="Ficha de identificação da clínica">
        <div className="ficha__cabeca">
          <h2 className="ficha__titulo">Identificação</h2>
          <Stamp
            className="ficha__carimbo"
            top="PRIMEIRA CONSULTA"
            middle="AVALIAÇÃO"
            tone="green"
            size={112}
            rotate={-14}
          />
        </div>
        <dl className="ficha__campos">
          <div className="campo">
            <dt>Endereço</dt>
            <dd className="escrito">
              {clinica.endereco}, {clinica.bairro}
            </dd>
          </div>
          <div className="campo">
            <dt>Horário</dt>
            <dd className="escrito">Seg. a sex. 8h às 19h · Sáb. 8h às 13h</dd>
          </div>
          <div className="campo">
            <dt>Convênios</dt>
            <dd className="escrito">Amil, Bradesco, OdontoPrev, SulAmérica e outros</dd>
          </div>
          <div className="campo">
            <dt>Telefone</dt>
            <dd className="escrito">{clinica.telefone}</dd>
          </div>
        </dl>


        <fieldset className="retorno">
          <legend>Próximo retorno: quando fica melhor para você?</legend>
          <div className="retorno__opcoes">
            {periodos.map((p) => (
              <label key={p.id} className="opcao">
                <input
                  type="radio"
                  name="periodo"
                  value={p.id}
                  checked={periodo === p.id}
                  onChange={() => setPeriodo(p.id)}
                />
                <span className="opcao__rotulo">{p.rotulo}</span>
                <span className="opcao__detalhe">{p.detalhe}</span>
              </label>
            ))}
          </div>
          <div className="retorno__linha" aria-live="polite">
            <span className="retorno__label">Preferência</span>
            {escolhido ? (
              <span key={escolhido.id} className="retorno__escrito escrito">
                {escolhido.rotulo}, {escolhido.detalhe}
              </span>
            ) : (
              <span className="retorno__vazio" aria-label="Ainda não escolhido">
                ______________
              </span>
            )}
            {escolhido && (
              <Stamp
                key={`s-${escolhido.id}`}
                className="retorno__carimbo"
                top="PREFERÊNCIA"
                middle={escolhido.id.toUpperCase()}
                tone="pink"
                size={92}
                rotate={9}
              />
            )}
          </div>
          {escolhido && (
            <a
              className="retorno__enviar"
              href={linkWhatsApp(escolhido.id)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsIcon size={18} />
              <span>Enviar esta preferência pelo WhatsApp</span>
            </a>
          )}
        </fieldset>
      </div>
    </section>
  )
}

function Tratamentos() {
  return (
    <section className="pagina" id="tratamentos" aria-labelledby="t-trat">
      <div className="pagina__cabeca">
        <h2 id="t-trat">Registro de tratamentos</h2>
        <p>O que fazemos aqui, para quem é e quanto tempo leva. Tudo no mesmo endereço.</p>
      </div>
      <div className="tabela" role="table" aria-label="Tratamentos">
        <div className="tabela__linha tabela__linha--cabeca" role="row">
          <span role="columnheader">Tratamento</span>
          <span role="columnheader">Para quem</span>
          <span role="columnheader">Duração</span>
          <span role="columnheader">Como é</span>
        </div>
        {tratamentos.map((t) => (
          <div className="tabela__linha" role="row" key={t.nome}>
            <span role="cell" className="tabela__nome">
              {t.nome}
            </span>
            <span role="cell" className="escrito">
              {t.para}
            </span>
            <span role="cell" className="escrito tabela__tempo">
              {t.tempo}
            </span>
            <span role="cell" className="tabela__nota">
              {t.nota}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

const IDADE_MAX = 12
// altura (0 a 1) da curva em cada idade: sobe rápido no começo, depois mais devagar
const curvaY = (idade: number) => 0.85 - 0.62 * Math.pow(idade / IDADE_MAX, 0.7)
const pontosCurva = Array.from({ length: 49 }, (_, i) => (i / 48) * IDADE_MAX)
  .map((a, i) => `${i ? 'L' : 'M'}${(a / IDADE_MAX) * 1000} ${curvaY(a) * 220}`)
  .join(' ')

const marcos = [
  { anos: 0.5, idade: '6 meses', titulo: 'Nasce o primeiro dente', texto: 'Hora da primeira visita. Limpe com gaze ou dedeira depois da mamada.' },
  { anos: 2.5, idade: '2 a 3 anos', titulo: 'Escova sozinho, com ajuda', texto: 'Pasta com flúor do tamanho de um grão de arroz. Os pais terminam a escovação.' },
  { anos: 6, idade: '6 anos', titulo: 'Caem os de leite', texto: 'Nasce o primeiro molar permanente, lá no fundo. Ele é o que mais tem cárie.' },
  { anos: 9, idade: '8 a 10 anos', titulo: 'Avaliação de aparelho', texto: 'A melhor idade para ver se a mordida precisa de correção.' },
  { anos: 12, idade: '12 anos', titulo: 'Dentes permanentes', texto: 'Quase todos já nasceram. Consulta a cada 6 meses daqui pra frente.' },
]

function Criancas() {
  return (
    <section className="pagina pagina--rosa" id="criancas" aria-labelledby="t-cri">
      <div className="pagina__cabeca">
        <h2 id="t-cri">Os dentes das crianças, idade por idade</h2>
        <p>
          A Dra. Lívia atende do primeiro dente aos 12 anos. Este é o caminho que a gente acompanha
          com vocês.
        </p>
      </div>
      <div className="curva">
        <div className="curva__area">
          <svg className="curva__grafico" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
            {Array.from({ length: IDADE_MAX + 1 }, (_, a) => (
              <line key={a} className="curva__grade" x1={(a / IDADE_MAX) * 1000} x2={(a / IDADE_MAX) * 1000} y1="0" y2="220" />
            ))}
            <path className="curva__linha" d={pontosCurva} />
          </svg>
          {marcos.map((m, i) => (
            <span
              key={m.idade}
              className="curva__ponto"
              style={{ left: `${(m.anos / IDADE_MAX) * 100}%`, top: `${curvaY(m.anos) * 100}%` } as CSSProperties}
              aria-hidden="true"
            >
              {i + 1}
            </span>
          ))}
        </div>
        <div className="curva__eixo" aria-hidden="true">
          {[0, 2, 4, 6, 8, 10, 12].map((a) => (
            <span key={a} style={{ left: `${(a / IDADE_MAX) * 100}%` }}>
              {a === 0 ? 'nascimento' : `${a} anos`}
            </span>
          ))}
        </div>
        <ol className="curva__marcos">
          {marcos.map((m, i) => (
            <li key={m.idade}>
              <span className="curva__idade">
                <span className="curva__num" aria-hidden="true">{i + 1}</span>
                <span className="escrito">{m.idade}</span>
              </span>
              <strong>{m.titulo}</strong>
              <span>{m.texto}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="criancas__fala">
        Para os pequenos: aqui ninguém leva bronca por causa de doce. A gente conta o que vai
        fazer, mostra os instrumentos e só começa quando você deixar.
      </p>
    </section>
  )
}

function Equipe() {
  return (
    <section className="pagina" id="equipe" aria-labelledby="t-eq">
      <div className="pagina__cabeca">
        <h2 id="t-eq">Profissionais responsáveis</h2>
        <p>Quatro dentistas, cada um na sua especialidade. Você sabe com quem vai ser atendido antes de chegar.</p>
      </div>
      <ul className="equipe">
        {equipe.map((d) => (
          <li key={d.nome} className="dentista">
            <div className="dentista__foto" aria-hidden="true">
              <span>{d.iniciais}</span>
              <small>foto 3×4</small>
            </div>
            <div className="dentista__dados">
              <h3>{d.nome}</h3>
              <p className="dentista__area">{d.area}</p>
              <p>{d.texto}</p>
              <p className="dentista__cro">
                <span className="assinatura escrito">{d.nome.replace(/^Dr[a]?\. /, '')}</span>
                <span>{d.cro}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Convenios({ periodo }: { periodo: Periodo | null }) {
  return (
    <section className="pagina pagina--azul" id="convenios" aria-labelledby="t-conv">
      <div className="pagina__cabeca">
        <h2 id="t-conv">Convênios aceitos</h2>
        <p>
          Procure o seu plano. Se ele não estiver aqui, mande a foto da carteirinha que a gente
          confere.
        </p>
      </div>
      <ul className="convenios">
        {convenios.map((c, i) => (
          <li key={c} className="convenio">
            <span className="convenio__nome">{c}</span>
            <Stamp
              className="convenio__carimbo"
              top={c === 'Particular' ? 'PAGAMENTO' : 'CONVÊNIO'}
              middle="ACEITO"
              tone="green"
              size={74}
              rotate={[-11, 7, -4, 12, -8, 5, -13, 9][i]}
            />
          </li>
        ))}
        <li className="convenio convenio--vazio">
          <span className="convenio__nome">Seu plano não está na lista?</span>
          <a href={linkWhatsApp(periodo ?? undefined)} target="_blank" rel="noreferrer">
            Pergunte pelo WhatsApp
          </a>
        </li>
      </ul>
    </section>
  )
}

function Duvidas() {
  return (
    <section className="pagina" id="duvidas" aria-labelledby="t-duv">
      <div className="pagina__cabeca">
        <h2 id="t-duv">Orientações e dúvidas</h2>
        <p>As perguntas que mais ouvimos no consultório, respondidas com franqueza.</p>
      </div>
      <div className="duvidas">
        {duvidas.map((d, i) => (
          <details key={d.p} className="duvida" open={i === 0}>
            <summary>
              <span>{d.p}</span>
              <Plus className="duvida__icone" size={22} strokeWidth={2.25} aria-hidden="true" />
            </summary>
            <p>{d.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function ComoChegar() {
  return (
    <section className="pagina" id="como-chegar" aria-labelledby="t-mapa">
      <div className="pagina__cabeca">
        <h2 id="t-mapa">Como chegar</h2>
        <p>No coração do Méier, perto do trem, dos ônibus e do Jardim do Méier.</p>
      </div>
      <div className="chegar">
        <div className="chegar__mapa">
          <iframe
            title="Mapa da região do Méier"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-43.2905%2C-22.9075%2C-43.2725%2C-22.8965&layer=mapnik&marker=-22.9021%2C-43.2810"
          />
        </div>
        <ul className="chegar__info">
          <li>
            <MapPin aria-hidden="true" />
            <div>
              <strong>{clinica.endereco}</strong>
              <span>{clinica.bairro}</span>
            </div>
          </li>
          <li>
            <TrainFront aria-hidden="true" />
            <div>
              <strong>De trem</strong>
              <span>{clinica.referencia}, ramal Deodoro e Japeri.</span>
            </div>
          </li>
          <li>
            <Accessibility aria-hidden="true" />
            <div>
              <strong>Elevador e rampa</strong>
              <span>Sala no 3º andar. Avise e alguém desce para te buscar.</span>
            </div>
          </li>
          <li>
            <Clock aria-hidden="true" />
            <div className="chegar__horarios">
              {clinica.horarios.map((h) => (
                <p key={h.dias}>
                  <span>{h.dias}</span>
                  <span className="escrito">{h.horas}</span>
                </p>
              ))}
            </div>
          </li>
          <li>
            <Phone aria-hidden="true" />
            <div>
              <strong>{clinica.telefone}</strong>
              <span>Ou mensagem pelo WhatsApp, que é mais rápido.</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}

function Contracapa({ periodo }: { periodo: Periodo | null }) {
  const escolhido = periodos.find((p) => p.id === periodo)
  return (
    <footer className="contracapa">
      <div className="contracapa__chamada">
        <IpeMark size={64} />
        <h2>Está na hora do seu retorno?</h2>
        <p>
          {escolhido
            ? `Você marcou preferência por ${escolhido.rotulo.toLowerCase()} (${escolhido.detalhe}). Mande a mensagem e a gente encontra um horário.`
            : 'Mande uma mensagem, diga se prefere manhã, tarde ou sábado, e a gente encontra um horário.'}
        </p>
        <a className="botao-zap botao-zap--claro" href={linkWhatsApp(periodo ?? undefined)} target="_blank" rel="noreferrer">
          <WhatsIcon />
          <span>Agendar pelo WhatsApp</span>
        </a>
      </div>
      <div className="contracapa__rodape">
        <p>
          Ipê Odontologia · {clinica.endereco}, {clinica.bairro}
        </p>
        <p>
          Clínica fictícia, criada como projeto de portfólio por{' '}
          <a href="https://novo-portifolio-flax.vercel.app" target="_blank" rel="noreferrer">
            Gabriel Oliveira
          </a>
          . Nomes, registros e telefone são ilustrativos.
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const [periodo, setPeriodo] = useState<Periodo | null>(null)
  return (
    <>
      <a className="pular" href="#tratamentos">
        Pular para o conteúdo
      </a>
      <Topo periodo={periodo} />
      <main>
        <Abertura periodo={periodo} setPeriodo={setPeriodo} />
        <Tratamentos />
        <Criancas />
        <Equipe />
        <Convenios periodo={periodo} />
        <Duvidas />
        <ComoChegar />
      </main>
      <Contracapa periodo={periodo} />
    </>
  )
}
