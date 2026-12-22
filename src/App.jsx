import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Menu,
  MessageCircleHeart,
  Music2,
  Play,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react'

function App({ page = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (destination) => {
    setMenuOpen(false)
    window.location.href = destination === 'home' ? 'index.html' : `${destination}.html`
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#fffaf9] text-[#271f35]">
      <HeartRain />
      <Header route={page} menuOpen={menuOpen} setMenuOpen={setMenuOpen} go={go} />
      {page === 'home' && <Home go={go} />}
      {page === 'cantame' && <CantamePage go={go} />}
      {page === 'cupido' && <CupidoPage go={go} />}
      {page === 'parejas' && <CouplesPage go={go} />}
      <Footer />
    </div>
  )
}

function Header({ route, menuOpen, setMenuOpen, go }) {
  return <header className="fixed inset-x-0 top-0 z-30 border-b border-[#f4e8e6]/80 bg-[#fffaf9]/90 shadow-sm backdrop-blur-lg">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Navegación principal">
      <a href="index.html" className="flex items-center" aria-label="Ir al inicio de Corazón Mío">
        <img src="/images/logo.png" alt="Corazón Mío" className="h-10 w-auto max-w-[190px] object-contain" />
      </a>
      <div className="hidden items-center gap-7 text-sm font-medium text-[#6b6074] md:flex">
        <NavButton active={route === 'home'} href="index.html">Inicio</NavButton>
        <NavButton active={route === 'cantame'} href="cantame.html">Cantame</NavButton>
        <NavButton active={route === 'cupido'} href="cupido.html">Cupido</NavButton>
        <button onClick={() => go('cantame')} className="rounded-full bg-[#271f35] px-5 py-3 text-white transition hover:-translate-y-0.5 hover:bg-[#3d2e4e]">Empezar <ArrowRight className="ml-1 inline" size={16} /></button>
      </div>
      <button className="rounded-full p-2 md:hidden" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </nav>
    {menuOpen && <div className="mx-4 mb-4 rounded-3xl border border-[#f4e7e5] bg-white p-4 shadow-xl md:hidden">
      {[['Inicio', 'home'], ['Cantame', 'cantame'], ['Cupido', 'cupido']].map(([label, page]) => <button key={page} className="block w-full rounded-2xl px-4 py-3 text-left text-sm font-medium" onClick={() => go(page)}>{label}</button>)}
    </div>}
  </header>
}

function HeartRain() {
  return <div className="heart-rain" aria-hidden="true">{Array.from({ length: 13 }, (_, index) => <span key={index}>♥</span>)}</div>
}

function NavButton({ active, children, href }) {
  return <a href={href} className={`transition hover:text-[#e95279] ${active ? 'font-bold text-[#e95279]' : ''}`}>{children}</a>
}

function Home({ go }) {
  return <main>
    <section className="relative px-5 pb-20 pt-24 lg:px-8 lg:pb-28 lg:pt-32">
      <div className="absolute -right-48 -top-40 h-[550px] w-[550px] rounded-full bg-[#ffd7df]/55 blur-3xl" /><div className="absolute left-[-18rem] top-72 h-[420px] w-[420px] rounded-full bg-[#e8dcff]/45 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.02fr_.98fr]">
        <div className="animate-fade-up"><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f3d9de] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[.15em] text-[#d55376] shadow-sm"><Sparkles size={14} /> Hecho para conectar</div><h1 className="max-w-xl font-display text-5xl font-bold leading-[1.02] tracking-[-.045em] sm:text-7xl">Las historias más bonitas <span className="text-[#ec6686]">empiezan</span> con una conexión.</h1><p className="mt-7 max-w-lg text-lg leading-relaxed text-[#6b6074]">Un espacio para dedicar lo que sientes, encontrar personas afines y convertir cada conexión en un recuerdo.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><button onClick={() => go('cantame')} className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#271f35] px-6 py-4 font-semibold text-white shadow-xl shadow-[#271f35]/15 transition hover:-translate-y-1">Conoce Cantame <ArrowRight size={18} className="transition group-hover:translate-x-1" /></button><button onClick={() => go('cupido')} className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold text-[#6b6074] transition hover:bg-white">Descubre Cupido</button></div><div className="mt-12 flex items-center gap-4 text-sm text-[#817584]"><div className="flex -space-x-2"><span className="avatar bg-[#f6a7b9]">M</span><span className="avatar bg-[#d7b8ed]">L</span><span className="avatar bg-[#f7c48a]">A</span></div><span>Creando conexiones que se sienten de verdad</span></div></div>
        <HeroVisual />
      </div>
    </section>
    <section className="border-y border-[#f4e8e6] bg-white/70 px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">{features.map(({ icon: Icon, title, copy }) => <div key={title} className="flex gap-4"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#fff0f2] text-[#ed6484]"><Icon size={22} /></div><div><h2 className="font-display text-lg font-bold">{title}</h2><p className="mt-1 text-sm leading-relaxed text-[#817584]">{copy}</p></div></div>)}</div></section>
    <section className="px-5 py-24 lg:px-8"><div className="mx-auto max-w-6xl"><div className="mb-12 max-w-2xl"><p className="eyebrow">Un universo para conectar</p><h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Elige tu manera de sentir.</h2><p className="mt-4 text-lg text-[#817584]">Cada historia es diferente. Por eso creamos experiencias para cada forma de conectar.</p></div><div className="grid gap-6 lg:grid-cols-2"><AppCard type="cantame" go={go} /><AppCard type="cupido" go={go} /></div></div></section>
    <section className="px-5 pb-24 lg:px-8"><div className="mx-auto max-w-6xl rounded-[2.5rem] bg-[#f5edff] px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:px-20 lg:py-16"><div className="max-w-xl"><p className="eyebrow text-[#8d5dcc]">También dentro de Cupido</p><h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Lo que sienten también se juega.</h2><p className="mt-5 text-lg leading-relaxed text-[#756482]">Cupido también tiene una dinámica para parejas: descubran cuánto se conocen con preguntas divertidas e íntimas.</p><button onClick={() => go('cupido')} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#6e42a4] px-6 py-3.5 font-semibold text-white transition hover:-translate-y-1">Conoce Cupido <ArrowRight size={17} /></button></div><Heart className="mx-auto mt-10 text-[#d4b8ef] lg:mr-10 lg:mt-0" size={140} fill="currentColor" strokeWidth={1} /></div></section>
  </main>
}

const features = [{ icon: Music2, title: 'Dedica canciones', copy: 'Convierte una canción en ese mensaje que alguien nunca olvide.' }, { icon: UsersRound, title: 'Encuentra afinidades', copy: 'Descubre personas que comparten tus gustos y tu forma de ver la vida.' }, { icon: MessageCircleHeart, title: 'Comparte lo que sientes', copy: 'Crea momentos para compartir en Instagram y con tus personas favoritas.' }]

function ProductHero({ color, icon: Icon, eyebrow, title, description, go, children }) {
  return <section className={`relative overflow-hidden px-5 py-20 lg:px-8 lg:py-28 ${color.bg}`}><div className={`absolute -right-20 -top-32 h-96 w-96 rounded-full ${color.circle}`} /><div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_.85fr]"><div><button onClick={() => go('home')} className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#766875] hover:text-[#271f35]"><ArrowLeft size={16} /> Volver a Corazón Mío</button><div className={`mb-6 grid h-16 w-16 place-items-center rounded-2xl ${color.icon}`}><Icon size={30} /></div><p className={`eyebrow ${color.text}`}>{eyebrow}</p><h1 className="mt-4 max-w-xl font-display text-5xl font-bold leading-[1.04] tracking-tight sm:text-7xl">{title}</h1><p className="mt-6 max-w-lg text-lg leading-relaxed text-[#766875]">{description}</p><div className="mt-8 flex flex-wrap gap-3"><button className={`rounded-full px-6 py-3.5 font-semibold text-white ${color.button}`}>Muy pronto <ArrowRight className="ml-1 inline" size={17} /></button><button onClick={() => go('home')} className="rounded-full px-6 py-3.5 font-semibold text-[#6b6074] hover:bg-white/70">Conoce el universo</button></div></div>{children}</div></section>
}

function CantamePage({ go }) {
  return <main><ProductHero go={go} color={{ bg: 'bg-[#fff0f2]', circle: 'bg-[#ffd0d9]', icon: 'bg-[#f37b98] text-white', text: 'text-[#d65376]', button: 'bg-[#e95c7c]' }} icon={Music2} eyebrow="Tu música, tu mensaje" title={<>Haz que una canción diga lo que tú sientes<span className="text-[#f37b98]">.</span></>} description="Cantame convierte tus canciones favoritas en dedicatorias que se escuchan, se sienten y se comparten. Porque a veces una melodía dice todo."><SongCard /></ProductHero><InfoSection eyebrow="Una canción puede cambiar el día" title="Dedica momentos, no solo canciones." items={['Elige segundos especiales o comparte la canción completa.', 'Personaliza cada dedicatoria con tu propio mensaje.', 'Comparte tu momento en Instagram y sorprende a alguien.']} color="pink" /><section className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto max-w-6xl text-center"><p className="eyebrow">Hecho para compartir</p><h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold sm:text-5xl">Tu canción favorita merece una historia.</h2><div className="mt-12 grid gap-5 text-left sm:grid-cols-3"><MiniStat number="01" title="Elige" text="Encuentra esa canción que tiene un significado especial." /><MiniStat number="02" title="Dedica" text="Añade un mensaje y el fragmento perfecto para esa persona." /><MiniStat number="03" title="Comparte" text="Hazlo público o envíalo de forma privada." /></div></div></section></main>
}

function CupidoPage({ go }) {
  return <main><ProductHero go={go} color={{ bg: 'bg-[#f0eaff]', circle: 'bg-[#ded0ff]', icon: 'bg-[#7650ae] text-white', text: 'text-[#7650ae]', button: 'bg-[#6d45a5]' }} icon={Heart} eyebrow="Conexiones con intención" title={<>Tu match ideal puede estar más cerca de lo que imaginas<span className="text-[#7650ae]">.</span></>} description="Cupido te ayuda a encontrar personas con tus mismos gustos, intereses y ganas de conocer a alguien especial. Sin prisas, con afinidad."><MatchCard /></ProductHero><InfoSection eyebrow="Más que un match" title="Conoce a alguien que vibra como tú." items={['Descubre afinidades a partir de gustos e intereses reales.', 'El match solo ocurre cuando el interés es mutuo.', 'Comparte tu Instagram cuando quieras seguir la conversación.']} color="purple" /><section className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[.85fr_1fr]"><QuizCard /><div><p className="eyebrow text-[#8d5dcc]">También para quienes ya tienen pareja</p><h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">¿Qué tanto se conocen?</h2><p className="mt-5 text-lg leading-relaxed text-[#817584]">Cupido no solo conecta a quienes están buscando. También crea momentos para que las parejas jueguen, se sorprendan y descubran nuevas cosas el uno del otro.</p><button className="mt-7 rounded-full bg-[#6e42a4] px-6 py-3.5 font-semibold text-white">Próximamente <ArrowRight className="ml-1 inline" size={17} /></button></div></div></section><section className="px-5 py-20 lg:px-8"><div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2"><div><p className="eyebrow text-[#7650ae]">Tu espacio, tus reglas</p><h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Conectar también es sentirse seguro.</h2></div><p className="self-end text-lg leading-relaxed text-[#817584]">Tú decides qué compartir, cuándo iniciar una conversación y con quién quieres seguir conociéndote. Las conexiones bonitas empiezan con libertad y respeto.</p></div></section></main>
}

function CouplesPage({ go }) {
  return <main><ProductHero go={go} color={{ bg: 'bg-[#f5edff]', circle: 'bg-[#e5d1ff]', icon: 'bg-[#6e42a4] text-white', text: 'text-[#8d5dcc]', button: 'bg-[#6e42a4]' }} icon={MessageCircleHeart} eyebrow="Una dinámica para dos" title={<>¿Qué tanto te conoce tu pareja<span className="text-[#8d5dcc]">?</span></>} description="Ríanse, sorpréndanse y descubran cuánto saben el uno del otro con preguntas hechas para compartir. Una experiencia sencilla para volver a mirarse."><QuizCard /></ProductHero><section className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto max-w-6xl"><div className="max-w-2xl"><p className="eyebrow text-[#8d5dcc]">Así funciona</p><h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Un juego pequeño para una conexión enorme.</h2></div><div className="mt-12 grid gap-5 md:grid-cols-3"><MiniStat number="01" title="Responde" text="Cada persona contesta preguntas sobre la relación." /><MiniStat number="02" title="Comparen" text="Descubran en qué coinciden y qué los sorprende." /><MiniStat number="03" title="Compartan" text="Guarden su resultado y vuelvan a jugar cuando quieran." /></div></div></section><section className="px-5 py-20 lg:px-8"><div className="mx-auto max-w-3xl rounded-[2rem] bg-[#fff0f2] p-8 text-center sm:p-12"><Heart className="mx-auto text-[#f47b9b]" fill="currentColor" size={38} /><h2 className="mt-4 font-display text-3xl font-bold">Las mejores respuestas se dan con una sonrisa.</h2><button onClick={() => go('home')} className="mt-6 rounded-full bg-[#271f35] px-6 py-3.5 font-semibold text-white">Explorar Corazón Mío <ArrowRight className="ml-1 inline" size={17} /></button></div></section></main>
}

function InfoSection({ eyebrow, title, items, color }) { const purple = color === 'purple'; return <section className="px-5 py-20 lg:px-8 lg:py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2"><div className={`grid min-h-[320px] place-items-center rounded-[2rem] ${purple ? 'bg-[#f0eaff]' : 'bg-[#fff0f2]'}`}><div className={`grid h-40 w-40 place-items-center rounded-full ${purple ? 'bg-[#ded0ff]' : 'bg-[#ffd0d9]'}`}><Heart size={65} className={purple ? 'text-[#7650ae]' : 'text-[#f37b98]'} fill="currentColor" strokeWidth={1.2} /></div></div><div><p className={`eyebrow ${purple ? 'text-[#7650ae]' : ''}`}>{eyebrow}</p><h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">{title}</h2><ul className="mt-8 space-y-5">{items.map((item) => <li key={item} className="flex gap-3 text-[#766875]"><span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${purple ? 'bg-[#7650ae]' : 'bg-[#f37b98]'}`}><Check size={14} strokeWidth={3} /></span><span className="leading-relaxed">{item}</span></li>)}</ul></div></div></section> }
function MiniStat({ number, title, text }) { return <div className="rounded-3xl border border-[#f0e1e1] bg-[#fffaf9] p-6"><span className="font-display text-3xl font-bold text-[#f37b98]">{number}</span><h3 className="mt-5 font-display text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#817584]">{text}</p></div> }
function SongCard() { return <div className="relative mx-auto w-full max-w-sm rotate-2 rounded-[2rem] border-8 border-white bg-[#fff8f8] p-4 shadow-2xl shadow-[#cf718c]/20"><div className="flex items-center justify-between"><span className="font-display text-sm font-bold">Una dedicatoria para ti</span><span className="text-[#f07391]">•••</span></div><div className="song-cover mt-4 grid aspect-square place-items-center rounded-[1.5rem] bg-cover bg-center"><div className="grid h-16 w-16 place-items-center rounded-full bg-white/35 text-white shadow-lg backdrop-blur-sm transition hover:scale-110"><Play fill="currentColor" size={24} /></div></div><p className="mt-4 font-display text-xl font-bold">Para alguien especial</p><p className="mt-1 text-xs text-[#8a7b89]">Una canción dice más que mil palabras.</p><div className="mt-4 h-1.5 rounded-full bg-[#f6dce2]"><div className="h-full w-2/5 rounded-full bg-[#f27694]" /></div></div> }
function MatchCard() { return <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-white p-4 shadow-2xl shadow-[#7650ae]/15"><div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#c7a9e8] to-[#7650ae] p-6 pt-8 text-center text-white"><span className="absolute right-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs">98% match</span><div className="mx-auto grid h-28 w-28 place-items-center rounded-full border-4 border-white/70 bg-[#f3c1c9] text-4xl">✨</div><p className="mt-4 font-display text-2xl font-bold">Alguien especial</p><p className="text-sm text-white/75">Música · Café · Viajes</p></div><div className="flex items-center justify-between px-2 py-4"><span className="text-sm font-semibold">Tienen mucho en común</span><Heart className="text-[#7650ae]" fill="currentColor" size={20} /></div></div> }
function QuizCard() { return <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-[#fffaf9] p-5 shadow-2xl shadow-[#7650ae]/10"><div className="rounded-[1.5rem] bg-gradient-to-br from-[#f6d9e1] to-[#c7a9e8] p-6"><div className="flex items-center justify-between text-xs font-semibold text-[#6e42a4]"><span>Reto para dos</span><MessageCircleHeart size={18} /></div><div className="mt-8 rounded-2xl bg-white p-5 shadow-sm"><p className="text-xs font-semibold uppercase tracking-wider text-[#a18cae]">Pregunta 01</p><p className="mt-3 font-display text-xl font-bold">¿Cuál sería su viaje soñado?</p><div className="mt-4 space-y-2"><span className="block rounded-xl bg-[#f5edff] px-3 py-2 text-xs text-[#7650ae]">A. Una playa tranquila</span><span className="block rounded-xl bg-[#fff0f2] px-3 py-2 text-xs text-[#d65376]">B. Una aventura inesperada</span></div></div></div><div className="flex items-center justify-between px-2 pt-4"><span className="text-sm font-semibold">Jueguen y descúbranse</span><Heart size={19} className="text-[#f37b98]" fill="currentColor" /></div></div> }
function HeroVisual() { return <div className="relative mx-auto h-[440px] w-full max-w-[500px]"><div className="absolute left-1/2 top-1/2 h-[355px] w-[355px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffe2e7] sm:h-[420px] sm:w-[420px]" /><SongCard /><div className="absolute right-0 top-16 z-20 rounded-2xl bg-white px-4 py-3 shadow-xl"><span className="text-xs font-semibold">Una conexión<br /><span className="font-normal text-[#9c9099]">que se siente ✨</span></span></div></div> }
function AppCard({ type, go }) { const cantame = type === 'cantame'; return <article className={`group relative overflow-hidden rounded-[2rem] p-8 sm:p-10 ${cantame ? 'bg-[#fff0f2]' : 'bg-[#f0eaff]'}`}><div className={`absolute -right-20 -top-20 h-64 w-64 rounded-full ${cantame ? 'bg-[#ffd0d9]' : 'bg-[#ded0ff]'}`} /><div className="relative"><div className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl ${cantame ? 'bg-[#f37b98] text-white' : 'bg-[#7650ae] text-white'}`}>{cantame ? <Music2 size={25} /> : <Heart size={25} fill="currentColor" />}</div><p className={`eyebrow ${cantame ? 'text-[#d65376]' : 'text-[#7650ae]'}`}>{cantame ? 'Para compartir música' : 'Para encontrar conexiones'}</p><h3 className="mt-3 font-display text-4xl font-bold">{cantame ? 'cantame' : 'cupido'}<span className={cantame ? 'text-[#f37b98]' : 'text-[#7650ae]'}>.</span></h3><p className="mt-4 max-w-sm text-base leading-relaxed text-[#766875]">{cantame ? 'Dedica una canción, una serenata o ese pedacito que dice todo por ti.' : 'Conoce personas con tus mismos gustos, haz match y deja que una buena conversación comience.'}</p><ul className="mt-7 space-y-3 text-sm font-medium text-[#5e5363]"><li className="flex items-center gap-2"><Check size={16} className={cantame ? 'text-[#f37b98]' : 'text-[#7650ae]'} />{cantame ? 'Dedicatorias de segundos o canciones completas' : 'Matches basados en tus gustos'}</li><li className="flex items-center gap-2"><Check size={16} className={cantame ? 'text-[#f37b98]' : 'text-[#7650ae]'} />{cantame ? 'Comparte tus momentos en Instagram' : 'Conexiones bidireccionales y reales'}</li></ul><button onClick={() => go(type)} className={`mt-9 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition group-hover:-translate-y-1 ${cantame ? 'bg-[#e95c7c]' : 'bg-[#6d45a5]'}`}>Conocer {cantame ? 'Cantame' : 'Cupido'} <ArrowRight size={16} /></button></div></article> }
function Footer() { return <footer className="border-t border-[#f0e1e1] bg-white px-5 py-8 lg:px-8"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left"><a href="index.html" aria-label="Ir al inicio de Corazón Mío"><img src="/images/logo.png" alt="Corazón Mío" className="h-9 w-auto max-w-[175px] object-contain" /></a><p className="text-xs text-[#988c98]">Un lugar para sentir, compartir y conectar. ♥</p><div className="flex gap-4 text-[#988c98]"><span className="text-xs">@corazonmio.love</span><span className="text-xs">© 2027 Corazón Mío</span></div></div></footer> }

export default App
