import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowLeftRight, ArrowRight, ArrowUpRight, Armchair, BusFront,
  CalendarDays, Check, ChevronDown, Clock3, Compass, MapPin, Menu, Minus,
  Plus, Route, ShieldCheck, Sparkles, Ticket, Users, X
} from 'lucide-react'

type Trip = {
  id: number
  from: string
  to: string
  depart: string
  arrive: string
  duration: string
  price: number
  type: string
  seats: number
  tag?: string
}

const cities = [
  'Marabá', 'Belém', 'Parauapebas', 'Canaã dos Carajás', 'Redenção',
  'Tucuruí', 'Castanhal', 'Santarém', 'Altamira', 'Xinguara',
  'Imperatriz', 'São Luís', 'Açailândia', 'Balsas', 'Bacabal', 'Santa Inês', 'Caxias'
]

const trips: Trip[] = [
  { id: 1, from: 'Marabá', to: 'Belém', depart: '07:00', arrive: '15:30', duration: '8h 30min', price: 119.9, type: 'Executivo', seats: 18, tag: 'Mais procurada' },
  { id: 2, from: 'Marabá', to: 'Belém', depart: '21:30', arrive: '06:00', duration: '8h 30min', price: 139.9, type: 'Leito', seats: 7 },
  { id: 3, from: 'Marabá', to: 'Parauapebas', depart: '08:15', arrive: '10:45', duration: '2h 30min', price: 42.5, type: 'Convencional', seats: 22 },
  { id: 4, from: 'Marabá', to: 'Imperatriz', depart: '09:00', arrive: '12:20', duration: '3h 20min', price: 59.9, type: 'Executivo', seats: 12, tag: 'Conexão regional' },
  { id: 5, from: 'Belém', to: 'Santarém', depart: '18:00', arrive: '06:30', duration: '12h 30min', price: 189.9, type: 'Leito', seats: 9 },
  { id: 6, from: 'Imperatriz', to: 'São Luís', depart: '06:40', arrive: '14:50', duration: '8h 10min', price: 104.9, type: 'Executivo', seats: 16 },
  { id: 7, from: 'Marabá', to: 'Tucuruí', depart: '13:20', arrive: '17:10', duration: '3h 50min', price: 68.9, type: 'Convencional', seats: 20 },
  { id: 8, from: 'Imperatriz', to: 'Açailândia', depart: '10:10', arrive: '12:00', duration: '1h 50min', price: 35.9, type: 'Convencional', seats: 24 }
]

const money = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } }
}

function App() {
  const [from, setFrom] = useState('Marabá')
  const [to, setTo] = useState('Belém')
  const [date, setDate] = useState('2027-01-08')
  const [passengers, setPassengers] = useState(1)
  const [searched, setSearched] = useState(false)
  const [sort, setSort] = useState('recommended')
  const [selected, setSelected] = useState<Trip | null>(null)
  const [seats, setSeats] = useState<number[]>([])
  const [step, setStep] = useState(1)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const filtered = useMemo(() => {
    const list = trips.filter((trip) => trip.from === from && trip.to === to)
    return list.sort((a, b) =>
      sort === 'price' ? a.price - b.price :
      sort === 'time' ? a.depart.localeCompare(b.depart) : a.id - b.id
    )
  }, [from, to, sort])

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3000)
  }

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const search = () => {
    if (from === to) {
      notify('Escolha cidades diferentes para pesquisar.')
      return
    }
    setSearched(true)
    window.setTimeout(() => scrollTo('resultados'), 80)
  }

  const chooseDestination = (origin: string, destination: string) => {
    setFrom(origin)
    setTo(destination)
    setSearched(false)
    scrollTo('buscar')
  }

  const openTrip = (trip: Trip) => {
    setSelected(trip)
    setSeats([])
    setStep(1)
    setName('')
    setEmail('')
  }

  const closeModal = () => {
    setSelected(null)
    setStep(1)
  }

  const toggleSeat = (number: number) => {
    const occupied = [3, 6, 9, 14, 19, 22, 27]
    if (occupied.includes(number)) return
    setSeats((current) =>
      current.includes(number)
        ? current.filter((seat) => seat !== number)
        : current.length < passengers ? [...current, number] : current
    )
  }

  const navItems = [
    { label: 'Destinos', target: 'destinos' },
    { label: 'Rotas', target: 'rotas' },
    { label: 'A cooperativa', target: 'sobre' },
    { label: 'Dúvidas', target: 'ajuda' }
  ]

  return (
    <div className="site-shell">
      <div className="topline">
        <span className="topline-dot" />
        <span>DO PARÁ AO MARANHÃO</span>
        <span className="topline-divider" />
        <span className="topline-note">O Norte é o nosso ponto de partida.</span>
        <span className="topline-right">CAMINHOS QUE APROXIMAM <span>✳</span></span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Nortiva, início">
          <span className="wordmark-symbol"><Route size={22} strokeWidth={1.7} /></span>
          <span className="wordmark-name">NORTIVA<span>COOPERATIVA DE VIAGENS</span></span>
        </a>

        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
          {navItems.map((item) => (
            <button key={item.target} onClick={() => scrollTo(item.target)}>{item.label}</button>
          ))}
          <button className="mobile-nav-book" onClick={() => scrollTo('buscar')}>Encontrar viagem <ArrowUpRight size={16} /></button>
        </nav>

        <div className="header-right">
          <button className="account-button" onClick={() => notify('Área do passageiro demonstrativa.')}>Minha conta <ArrowUpRight size={14} /></button>
          <button className="header-book" onClick={() => scrollTo('buscar')}>Comprar passagem <ArrowRight size={16} /></button>
        </div>

        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-photo" />
          <div className="hero-vignette" />
          <div className="hero-grain" />
          <div className="hero-content">
            <motion.div className="hero-kicker" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
              <span className="kicker-rule" /> VIAGENS REGIONAIS, OUTRO JEITO DE IR
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .08, ease: [.22, 1, .36, 1] }}>
              O Norte tem<br />seu próprio <em>caminho.</em>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .23 }}>
              Cidades que se encontram. Histórias que continuam. Descubra uma experiência de viagem feita para aproximar você da sua região.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .38, duration: .7 }}>
              <button className="hero-primary" onClick={() => scrollTo('buscar')}>Planejar minha viagem <ArrowUpRight size={17} /></button>
              <button className="hero-secondary" onClick={() => scrollTo('destinos')}><span className="play-mark"><ArrowDown size={14} /></span> Explorar destinos</button>
            </motion.div>
          </div>

          <div className="hero-side-note">
            <span className="side-note-line" />
            <span>AMAZÔNIA PARAENSE<br />E TERRAS MARANHENSES</span>
          </div>

          <div className="hero-orbit-card">
            <span className="orbit-card-label">UM TERRITÓRIO, MUITOS CAMINHOS</span>
            <div className="orbit-route">
              <span className="orbit-node active" />
              <span className="orbit-line" />
              <span className="orbit-node" />
              <span className="orbit-line" />
              <span className="orbit-node" />
            </div>
            <div className="orbit-cities"><b>Marabá</b><b>Belém</b><b>São Luís</b></div>
            <span className="orbit-card-foot">PARÁ <i>·</i> MARANHÃO</span>
          </div>

          <div className="hero-bottomline">
            <span>05° 21' S — 49° 07' W</span>
            <span className="hero-bottom-center">NORTIVA / 01 — DESCUBRA O NORTE</span>
            <button onClick={() => scrollTo('buscar')}>ROLE PARA EXPLORAR <ArrowDown size={14} /></button>
          </div>
        </section>

        <section className="booking-area" id="buscar">
          <div className="booking-intro">
            <div>
              <span className="section-kicker"><i /> SUA PRÓXIMA HISTÓRIA COMEÇA AQUI</span>
              <h2>Vamos encontrar<br />o seu <em>caminho?</em></h2>
            </div>
            <p>Escolha o trecho, defina a data e encontre a opção que combina com a sua viagem.</p>
          </div>

          <div className="booking-card">
            <div className="booking-card-top">
              <span><Compass size={16} /> BUSCAR VIAGEM</span>
              <span className="booking-secure"><ShieldCheck size={15} /> Ambiente demonstrativo</span>
            </div>
            <div className="booking-fields">
              <label className="booking-field">
                <span>ORIGEM</span>
                <div className="booking-control"><MapPin size={17} /><select value={from} onChange={(event) => setFrom(event.target.value)}>{cities.map((city) => <option key={city}>{city}</option>)}</select><ChevronDown size={14} /></div>
              </label>
              <button className="swap-button" onClick={() => { setFrom(to); setTo(from) }} aria-label="Inverter origem e destino"><ArrowLeftRight size={17} /></button>
              <label className="booking-field">
                <span>DESTINO</span>
                <div className="booking-control"><MapPin size={17} /><select value={to} onChange={(event) => setTo(event.target.value)}>{cities.map((city) => <option key={city}>{city}</option>)}</select><ChevronDown size={14} /></div>
              </label>
              <label className="booking-field">
                <span>DATA DA IDA</span>
                <div className="booking-control"><CalendarDays size={17} /><input type="date" value={date} min="2026-12-30" onChange={(event) => setDate(event.target.value)} /></div>
              </label>
              <label className="booking-field passenger-select">
                <span>PASSAGEIROS</span>
                <div className="booking-control"><Users size={17} /><select value={passengers} onChange={(event) => setPassengers(Number(event.target.value))}>{[1, 2, 3, 4, 5].map((number) => <option key={number} value={number}>{number} {number === 1 ? 'pessoa' : 'pessoas'}</option>)}</select><ChevronDown size={14} /></div>
              </label>
              <button className="booking-submit" onClick={search}>Buscar viagens <ArrowRight size={18} /></button>
            </div>
            <div className="booking-promises">
              <span><Check size={14} /> Escolha de poltrona</span>
              <span><Check size={14} /> Informações organizadas</span>
              <span><Check size={14} /> Experiência simples</span>
              <small>Valores e horários ilustrativos.</small>
            </div>
          </div>
        </section>

        <section className="destinations-section" id="destinos">
          <div className="section-heading">
            <div>
              <span className="section-kicker"><i /> LUGARES QUE FAZEM PARTE DA GENTE</span>
              <h2>Conheça o Norte<br />por <em>outros ângulos.</em></h2>
            </div>
            <div className="section-heading-aside">
              <p>Da energia das capitais à tranquilidade dos rios, há muito para descobrir entre o Pará e o Maranhão.</p>
              <span className="heading-index">01 <i>/</i> DESTINOS</span>
            </div>
          </div>

          <div className="destination-editorial">
            <motion.article className="destination-feature" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .18 }}>
              <img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1800&q=90" alt="Paisagem verde da Amazônia" />
              <div className="destination-shade" />
              <div className="destination-topline"><span>01 / AMAZÔNIA PARAENSE</span><ArrowUpRight size={19} /></div>
              <div className="destination-feature-copy">
                <span>PARÁ</span>
                <h3>Belém</h3>
                <p>Uma cidade de sabores, encontros e identidade amazônica.</p>
                <button onClick={() => chooseDestination('Marabá', 'Belém')}>Encontrar passagem <ArrowRight size={16} /></button>
              </div>
              <span className="destination-number">01</span>
            </motion.article>

            <div className="destination-stack">
              <motion.article className="destination-small destination-river" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}>
                <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1100&q=85" alt="Águas e paisagem natural" />
                <div className="destination-shade" />
                <div className="destination-topline"><span>02 / ENCONTRO DAS ÁGUAS</span><ArrowUpRight size={18} /></div>
                <div className="destination-small-copy"><span>PARÁ</span><h3>Santarém</h3><button onClick={() => chooseDestination('Belém', 'Santarém')}>Explorar trecho <ArrowRight size={15} /></button></div>
              </motion.article>
              <motion.article className="destination-small destination-coast" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}>
                <img src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1100&q=85" alt="Mar e horizonte do litoral" />
                <div className="destination-shade" />
                <div className="destination-topline"><span>03 / LITORAL MARANHENSE</span><ArrowUpRight size={18} /></div>
                <div className="destination-small-copy"><span>MARANHÃO</span><h3>São Luís</h3><button onClick={() => chooseDestination('Imperatriz', 'São Luís')}>Explorar trecho <ArrowRight size={15} /></button></div>
              </motion.article>
            </div>
          </div>
          <div className="destination-caption"><span>DESTINOS EM DESTAQUE</span><span>PA / MA <i>—</i> CONEXÕES REGIONAIS</span></div>
        </section>

        <section className="route-experience" id="rotas">
          <div className="route-experience-bg" />
          <div className="route-experience-head">
            <div>
              <span className="section-kicker light-kicker"><i /> CONEXÕES QUE MOVEM A REGIÃO</span>
              <h2>O caminho também<br />faz parte da <em>viagem.</em></h2>
            </div>
            <p>Trechos selecionados para você visualizar como a NORTIVA conecta cidades e aproxima possibilidades.</p>
          </div>
          <div className="route-board">
            <div className="route-board-top"><span>ROTAS REGIONAIS</span><span>CONSULTE DISPONIBILIDADE <ArrowUpRight size={14} /></span></div>
            <button className="route-row" onClick={() => chooseDestination('Marabá', 'Belém')}>
              <span className="route-city"><small>ORIGEM</small><b>Marabá</b><i>PARÁ</i></span>
              <span className="route-connector"><span>01</span><i /><ArrowRight size={18} /></span>
              <span className="route-city"><small>DESTINO</small><b>Belém</b><i>PARÁ</i></span>
              <span className="route-row-action">VER TRECHO <ArrowUpRight size={16} /></span>
            </button>
            <button className="route-row" onClick={() => chooseDestination('Marabá', 'Imperatriz')}>
              <span className="route-city"><small>ORIGEM</small><b>Marabá</b><i>PARÁ</i></span>
              <span className="route-connector"><span>02</span><i /><ArrowRight size={18} /></span>
              <span className="route-city"><small>DESTINO</small><b>Imperatriz</b><i>MARANHÃO</i></span>
              <span className="route-row-action">VER TRECHO <ArrowUpRight size={16} /></span>
            </button>
            <button className="route-row" onClick={() => chooseDestination('Imperatriz', 'São Luís')}>
              <span className="route-city"><small>ORIGEM</small><b>Imperatriz</b><i>MARANHÃO</i></span>
              <span className="route-connector"><span>03</span><i /><ArrowRight size={18} /></span>
              <span className="route-city"><small>DESTINO</small><b>São Luís</b><i>MARANHÃO</i></span>
              <span className="route-row-action">VER TRECHO <ArrowUpRight size={16} /></span>
            </button>
            <div className="route-board-foot"><span><span className="live-dot" /> TRECHOS ILUSTRATIVOS</span><span>ESCOLHA UMA ROTA PARA PREENCHER A BUSCA</span></div>
          </div>
          <div className="route-experience-note"><span>02 — CONEXÕES</span><span>MAIS PERTO DE QUEM IMPORTA.</span></div>
        </section>

        <section className="results-section" id="resultados">
          <div className="results-wrap">
            <div className="results-header">
              <div><span className="section-kicker"><i /> CONSULTA DE VIAGENS</span><h2>{searched ? <>Seu trecho: <em>{from} — {to}</em></> : <>A próxima saída<br />pode estar <em>aqui.</em></>}</h2><p>{searched ? 'Opções de demonstração para a combinação selecionada.' : 'Faça uma busca para visualizar horários, categorias e valores ilustrativos.'}</p></div>
              {searched && <label className="sort-select"><span>ORDENAR POR</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">Recomendados</option><option value="price">Menor preço</option><option value="time">Horário de saída</option></select><ChevronDown size={14} /></label>}
            </div>
            {!searched ? (
              <div className="results-empty"><span className="empty-ticket"><Ticket size={22} /></span><div><b>Seu próximo destino está esperando.</b><p>Escolha origem e destino acima para consultar as opções disponíveis na demonstração.</p></div><button onClick={() => scrollTo('buscar')}>Fazer uma busca <ArrowRight size={16} /></button></div>
            ) : filtered.length === 0 ? (
              <div className="results-empty"><span className="empty-ticket"><Route size={22} /></span><div><b>Não encontramos esse trecho na demonstração.</b><p>Experimente uma das conexões regionais em destaque.</p></div><button onClick={() => chooseDestination('Marabá', 'Belém')}>Ver Marabá — Belém <ArrowRight size={16} /></button></div>
            ) : (
              <div className="trip-results">
                {filtered.map((trip) => (
                  <motion.article layout key={trip.id} className="trip-result">
                    <div className="trip-result-main"><span className="trip-label">{trip.tag || 'SAÍDA DISPONÍVEL'}</span><div className="trip-time-line"><div><b>{trip.depart}</b><span>{trip.from}</span></div><div className="trip-path"><span>{trip.duration}</span><i /><small>Direto</small></div><div><b>{trip.arrive}</b><span>{trip.to}</span></div></div></div>
                    <div className="trip-details"><span><BusFront size={17} /> {trip.type}</span><span><Armchair size={16} /> {trip.seats} lugares livres</span><span><Clock3 size={16} /> {trip.duration}</span></div>
                    <div className="trip-buy"><small>A PARTIR DE</small><b>{money(trip.price)}</b><button onClick={() => openTrip(trip)}>Escolher <ArrowRight size={15} /></button></div>
                  </motion.article>
                ))}
              </div>
            )}
            {searched && <p className="results-disclaimer"><ShieldCheck size={14} /> Esta é uma experiência demonstrativa. Horários, disponibilidade, rotas e preços não são dados de operação real.</p>}
          </div>
        </section>

        <section className="manifesto-section" id="sobre">
          <div className="manifesto-visual">
            <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=90" alt="Floresta tropical iluminada pelo sol" />
            <div className="manifesto-visual-overlay" />
            <span className="manifesto-coordinate">NOSSA TERRA, NOSSOS CAMINHOS / 05° 21' S</span>
            <div className="manifesto-stamp"><Sparkles size={18} /><span>Feito de encontros<br />e novos caminhos.</span></div>
          </div>
          <motion.div className="manifesto-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }}>
            <span className="section-kicker"><i /> A IDEIA POR TRÁS DA NORTIVA</span>
            <h2>Mais do que<br />chegar. É sobre<br /><em>pertencer.</em></h2>
            <p>A NORTIVA nasce de uma ideia simples: a nossa região merece conexões pensadas para a realidade de quem vive aqui.</p>
            <p>Entre o Pará e o Maranhão existem histórias, famílias, trabalho e descobertas. Queremos representar essa proximidade em uma experiência clara, acolhedora e fácil de usar.</p>
            <button className="manifesto-link" onClick={() => scrollTo('como-funciona')}>Conheça a experiência <ArrowUpRight size={17} /></button>
            <div className="manifesto-signature">NORTIVA <span>— caminhos que aproximam</span></div>
          </motion.div>
        </section>

        <section className="how-section" id="como-funciona">
          <div className="how-heading">
            <span className="section-kicker light-kicker"><i /> SEM COMPLICAÇÃO</span>
            <h2>Da escolha ao embarque,<br />tudo no <em>seu ritmo.</em></h2>
            <p>Uma jornada pensada para deixar cada etapa mais clara.</p>
          </div>
          <div className="how-steps">
            <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><span className="step-number">01</span><MapPin size={25} /><h3>Encontre seu trecho</h3><p>Escolha a cidade de origem, destino e a data que funciona para você.</p></motion.article>
            <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: .12 }}><span className="step-number">02</span><Armchair size={25} /><h3>Escolha seu lugar</h3><p>Visualize a disposição das poltronas e selecione seus assentos.</p></motion.article>
            <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: .24 }}><span className="step-number">03</span><Ticket size={25} /><h3>Revise sua viagem</h3><p>Confira as informações do passageiro e o resumo da reserva.</p></motion.article>
          </div>
        </section>

        <section className="faq-section" id="ajuda">
          <div className="faq-intro">
            <span className="section-kicker"><i /> INFORMAÇÃO TAMBÉM É CUIDADO</span>
            <h2>Ficou com<br />alguma <em>dúvida?</em></h2>
            <p>Uma boa experiência começa com respostas claras. Veja como a demonstração funciona.</p>
            <span className="faq-index">03 <i>/</i> AJUDA</span>
          </div>
          <div className="faq-list">
            <details><summary>Os horários e valores são reais?<Plus size={18} /></summary><p>Não. A NORTIVA apresentada aqui é um protótipo demonstrativo. Horários, preços, disponibilidade e rotas servem apenas para ilustrar a experiência.</p></details>
            <details><summary>Posso escolher a poltrona?<Plus size={18} /></summary><p>Sim, nesta demonstração você pode abrir uma viagem, visualizar o mapa do ônibus e selecionar assentos para conhecer o fluxo.</p></details>
            <details><summary>Consigo concluir uma compra?<Plus size={18} /></summary><p>Não há cobrança, emissão de bilhete ou reserva real conectada a uma operadora. A última etapa apenas confirma visualmente a pré-reserva demonstrativa.</p></details>
            <details><summary>Quais regiões a experiência apresenta?<Plus size={18} /></summary><p>O conteúdo foi pensado em torno de conexões regionais entre cidades do Pará e do Maranhão.</p></details>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-background" />
          <div className="closing-content">
            <span className="section-kicker light-kicker"><i /> O NORTE TEM MUITO A MOSTRAR</span>
            <h2>Seu próximo<br />capítulo começa<br /><em>na estrada.</em></h2>
            <p>Escolha um destino. O resto é caminho.</p>
            <button onClick={() => scrollTo('buscar')}>Planejar minha viagem <ArrowUpRight size={18} /></button>
          </div>
          <div className="closing-aside"><span>PA / MA</span><i /> <span>CAMINHOS QUE APROXIMAM</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="wordmark footer-wordmark" href="#"><span className="wordmark-symbol"><Route size={22} /></span><span className="wordmark-name">NORTIVA<span>COOPERATIVA DE VIAGENS</span></span></a>
            <p>Seu caminho.<br />Sua região. Novas histórias.</p>
          </div>
          <div className="footer-links">
            <div><b>EXPLORE</b><button onClick={() => scrollTo('destinos')}>Destinos</button><button onClick={() => scrollTo('rotas')}>Rotas regionais</button><button onClick={() => scrollTo('buscar')}>Buscar viagens</button></div>
            <div><b>A NORTIVA</b><button onClick={() => scrollTo('sobre')}>Nossa ideia</button><button onClick={() => scrollTo('como-funciona')}>Como funciona</button><button onClick={() => scrollTo('ajuda')}>Dúvidas frequentes</button></div>
            <div><b>ATENDIMENTO</b><span>Canal demonstrativo</span><span>Segunda a sábado</span><button onClick={() => notify('Canal de atendimento demonstrativo.')}>Fale com a gente <ArrowUpRight size={14} /></button></div>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 NORTIVA. Marca fictícia — projeto demonstrativo.</span><span>FEITO NO NORTE DO BRASIL <i>✳</i></span></div>
      </footer>

      <div className="mobile-quickbar">
        <button onClick={() => scrollTo('buscar')}><Ticket size={17} /> Passagens</button>
        <button onClick={() => scrollTo('destinos')}><Compass size={17} /> Destinos</button>
        <button onClick={() => notify('Área do passageiro demonstrativa.')}><Users size={17} /> Minha conta</button>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="modal-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal}>
            <motion.div className="reservation-modal" initial={{ opacity: 0, y: 28, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18 }} onClick={(event) => event.stopPropagation()}>
              <div className="modal-top">
                <div><span className="section-kicker"><i /> PRÉ-RESERVA DEMONSTRATIVA · {step}/3</span><h2>{step === 1 ? 'Escolha seu lugar.' : step === 2 ? 'Quem vai viajar?' : 'Confira os detalhes.'}</h2></div>
                <button className="modal-close" onClick={closeModal}><X size={19} /></button>
              </div>
              <div className="modal-progress"><i style={{ width: (step * 33.333) + '%' }} /></div>
              <div className="modal-route-summary"><div><small>ORIGEM</small><b>{selected.from}</b><span>{selected.depart}</span></div><ArrowRight size={18} /><div><small>DESTINO</small><b>{selected.to}</b><span>{selected.arrive}</span></div><div className="modal-summary-price"><small>VALOR ILUSTRATIVO</small><b>{money(selected.price * passengers)}</b></div></div>

              {step === 1 && (
                <div className="seat-step">
                  <div className="seat-heading"><div><b>Mapa de poltronas</b><span>Selecione {passengers} {passengers === 1 ? 'assento' : 'assentos'}.</span></div><span className="seat-driver"><BusFront size={17} /> FRENTE DO ÔNIBUS</span></div>
                  <div className="seat-legend"><span><i className="legend-free" /> Livre</span><span><i className="legend-selected" /> Selecionada</span><span><i className="legend-occupied" /> Ocupada</span></div>
                  <div className="bus-map">
                    <div className="bus-windshield"><span>PAINEL DO MOTORISTA</span><span>◜──────◝</span></div>
                    <div className="seat-grid">{Array.from({ length: 28 }, (_, index) => index + 1).map((number) => {
                      const occupied = [3, 6, 9, 14, 19, 22, 27].includes(number)
                      const chosen = seats.includes(number)
                      return <button key={number} className={'seat ' + (occupied ? 'occupied' : chosen ? 'chosen' : '')} disabled={occupied} onClick={() => toggleSeat(number)}>{number}</button>
                    })}</div>
                    <div className="bus-back">FIM DO VEÍCULO</div>
                  </div>
                  <div className="seat-selection-summary"><span>Poltronas escolhidas</span><b>{seats.length ? seats.sort((a, b) => a - b).join(', ') : 'Nenhuma'}</b></div>
                  {seats.length !== passengers && <small className="form-hint">Selecione {passengers - seats.length} {passengers - seats.length === 1 ? 'poltrona' : 'poltronas'} para continuar.</small>}
                </div>
              )}

              {step === 2 && (
                <div className="passenger-step">
                  <label>Nome completo<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nome do passageiro" /></label>
                  <label>E-mail<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" /></label>
                  <div className="demo-notice"><ShieldCheck size={17} /><span>Seus dados não serão enviados nem armazenados. Este formulário é apenas demonstrativo.</span></div>
                </div>
              )}

              {step === 3 && (
                <div className="review-step">
                  <div><span>Passageiro</span><b>{name}</b></div>
                  <div><span>E-mail</span><b>{email}</b></div>
                  <div><span>Data da viagem</span><b>{date.split('-').reverse().join('/')}</b></div>
                  <div><span>Poltrona(s)</span><b>{seats.sort((a, b) => a - b).join(', ')}</b></div>
                  <div><span>Categoria</span><b>{selected.type}</b></div>
                  <div className="review-total"><span>Total demonstrativo</span><b>{money(selected.price * passengers)}</b></div>
                  <div className="demo-notice"><ShieldCheck size={17} /><span>Nenhuma passagem será emitida e nenhum pagamento será realizado.</span></div>
                </div>
              )}

              <div className="modal-actions">
                {step > 1 && <button className="modal-back" onClick={() => setStep((current) => current - 1)}>Voltar</button>}
                {step < 3 ? (
                  <button className="modal-next" onClick={() => {
                    if (step === 1 && seats.length !== passengers) { notify('Selecione a quantidade correta de poltronas.'); return }
                    if (step === 2 && (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) { notify('Informe nome e e-mail válidos.'); return }
                    setStep((current) => current + 1)
                  }}>Continuar <ArrowRight size={16} /></button>
                ) : (
                  <button className="modal-next" onClick={() => { closeModal(); notify('Demonstração concluída. Nenhuma reserva real foi criada.') }}>Concluir demonstração <Check size={16} /></button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{toast && <motion.div className="toast-message" initial={{ opacity: 0, y: 18, x: '-50%' }} animate={{ opacity: 1, y: 0, x: '-50%' }} exit={{ opacity: 0, y: 12, x: '-50%' }}><span><Check size={15} /></span>{toast}</motion.div>}</AnimatePresence>
    </div>
  )
}

export default App
