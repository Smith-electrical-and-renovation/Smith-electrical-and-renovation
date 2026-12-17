import { useState } from 'react'
import type { FormEvent } from 'react'

const wa = 'https://wa.me/27716076252'
const phone = '071 607 6252'
const email = 'smithelectricalrenovation@gmail.com'
const address = 'Plot 105 Lewezene Estate, Cullinan, South Africa, 1000'
const areas = ['Cullinan', 'Rayton', 'Pretoria East', 'Bronkhorstspruit', 'Whole Gauteng', 'Limpopo', 'Mpumalanga', 'North West', 'Free State']
const links = [['Services', 'services'], ['Estates & Commercial', 'estates'], ['Our Work', 'work'], ['Why Us', 'why-us'], ['Contact', 'contact']]
const paths = {
  logo: 'M2 11 12 2l10 9M4.5 9.5V22h15V9.5M12.8 7l-4 7H12l-.9 5 4.5-7H12l.8-5Z',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  roof: 'm2 12 10-8 10 8M5 11v9h14v-9m-10 9v-5h6v5',
  gutter: 'M3 5h18l-3 6H6L3 5Zm13 6v7h5m-15-3v4m-3-2h6',
  hammer: 'm12 9-8 8a2 2 0 0 0 3 3l8-8m-5-7 3-3 8 8-3 3-8-8Zm6 0 2-2 3 3-2 2',
  tiles: 'M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z',
  air: 'M3 8h12a2.5 2.5 0 1 0-2.5-2.5M2 12h17a2.5 2.5 0 1 1-2.5 2.5M4 16h6a2.5 2.5 0 1 1-2.5 2.5',
  drop: 'M12 2c3 5 7 8.5 7 13a7 7 0 0 1-14 0c0-4.5 4-8 7-13Zm-3 13a3 3 0 0 0 3 3',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  badge: 'M8 15l-1 7 5-3 5 3-1-7m3-6a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-10 0 2 2 4-4',
  file: 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-5v5l3 2',
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  chevron: 'm6 9 6 6 6-6',
  check: 'm5 12 4 4L19 6',
  pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  building: 'M3 22h18M5 22V3h10v19m0-13h4v13M8 7h4m-4 4h4m-4 4h4m-3 7v-3h2v3',
  spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
  tag: 'M3 3h8l10 10-8 8L3 11V3Zm4 4h.01',
  phone: 'M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  facebook: 'M14 22V13h3l.5-4H14V7c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v9',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
  image: 'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6m-5-9h.01',
  whatsapp: 'M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.3-4.6A8.5 8.5 0 1 1 20.5 11.7ZM9 8l.9 2.2-.8.9a7 7 0 0 0 3.7 3.2l.9-1 2.2 1c0 1.2-.8 1.8-1.8 1.7-3.2-.3-6.4-3.1-6.7-5.9C7.2 8.7 8 8 9 8Z',
}
type IconName = keyof typeof paths
function Icon({ name, size = 22, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={paths[name]} /></svg>
}

const services: [IconName, string, string, string][] = [
  ['bolt', 'Electrical Services', 'Safe, dependable electrical work, from a single fault to a complete installation.', 'Fault finding & repairs|DB boards, new installations & rewiring|Plugs, lights & switches|Geysers & stoves|Gate motors & intercoms|Borehole & pump wiring|Prepaid meters & sub-meters|Certificates of Compliance (COC)|3-phase installations'],
  ['sun', 'Solar & Inverters', 'Keep the lights on with solar and backup power designed around your property.', 'Solar system design & installation|Hybrid & off-grid setups|Inverters, batteries & backup power|Troubleshooting & upgrades|Loadshedding backup|Energy-saving solutions'],
  ['roof', 'Roofing & Waterproofing', 'Protect your property from leaks and weather with durable roof repairs and coatings.', 'Residential & industrial liquid rubber spray-on waterproofing|Flat, tile, metal & concrete roofs|Roof repairs & resprays|UV-resistant protection with 350% elasticity'],
  ['gutter', 'Seamless Gutters & Water Management', 'Direct rainwater away from your property with a system built to fit.', 'Seamless gutter supply & installation|Repairs & replacements|Downpipes & stormwater drainage|Rainwater diversion & water tank connections|Fibre Cement & Chromadek fascia and bargeboards'],
  ['hammer', 'Renovations & Building Works', 'Practical home improvements and building work from one reliable team.', 'Home improvements|Ceilings & drywall (rhinoboard)|Interior & exterior painting|Damp & crack repairs|General maintenance|Extensions & alterations'],
  ['tiles', 'Tiling Solutions', 'Precisely laid tiles for kitchens, bathrooms, and living spaces.', 'Floor & wall tiling|Shower tiling & waterproofing|Bathroom & kitchen renovations|Splashbacks|Tile removal & replacement|Laser-level alignment'],
  ['air', 'Air-Conditioning & HVAC', 'Keep your spaces comfortable with air-conditioning installation and servicing.', 'Air-conditioner supply & installation|Residential & commercial HVAC servicing|Maintenance, fault finding & repairs'],
  ['drop', 'Plumbing Services', 'From a leaking pipe to a new geyser, get practical help with your water systems.', 'Leak detection & repairs|Geyser installations & servicing|Bathroom & kitchen plumbing|Boreholes & pump systems|Water waste management'],
]
const trust: [IconName, string, string][] = [
  ['shield', 'Reliable • Professional • On Time', 'Workmanship you can count on'],
  ['badge', '100% Satisfaction Guarantee', 'We stand behind our work'],
  ['file', 'Registered Company', 'Reg. No. 2026/688990/07'],
  ['clock', 'Always Open', 'Reach us when you need us'],
]
const clients = ['Residential Estates', 'Townhouse Complexes', 'Apartment Blocks', 'Body Corporates', 'Lodges & Guesthouses', 'Commercial Properties', 'New Developments']
const benefits: [IconName, string, string][] = [
  ['shield', 'Single Trusted Contractor', 'One point of contact across multiple trades.'],
  ['badge', 'Qualified & Experienced Team', 'Hands-on experience for residential and commercial jobs.'],
  ['spark', 'Clean & Neat Installations', 'Careful work and a tidy site when the job is done.'],
  ['file', 'SANS & COC Compliance', 'Work that follows applicable standards, with COCs where required.'],
  ['tag', 'Affordable & Honest Quotes', 'A clear scope and upfront pricing before work starts.'],
  ['check', '100% Satisfaction Guarantee', 'We stand behind the work we do.'],
]
const projects = [
  { name: 'Tile Renovation', description: 'A lounge, bedroom, kitchen and hallway transformation.', stages: ['Old, worn floor tiles', 'Laser-level marking and adhesive prep', 'Clean, modern tiled finish'], images: ['/images/tiles-1.webp', '/images/tiles-2.webp', '/images/tiles-3.webp'] },
  { name: 'Roof Waterproofing', description: 'From a leaking roof to a sealed, seamless finish.', stages: ['Cracked, leaking roof surface', 'Surface repairs and coating preparation', 'Seamless liquid rubber coating'] },
  { name: 'Electrical & Control Panels', description: 'Borehole and pump controls, DB board testing and diagnostics.', stages: ['Existing borehole and pump control panel', 'DB board testing and diagnostics', 'Completed control panel work'] },
]
const projectPhotos = [
  { file: 'hybrid-inverter', name: 'Hybrid solar inverter', description: 'Wall-mounted hybrid inverter with an electrical enclosure above it.' },
  { file: 'lithium-battery', name: 'Lithium backup battery', description: 'Rack-mounted battery with a wall-mounted electrical enclosure.' },
  { file: 'wall-mounted-inverter', name: 'Inverter and distribution boards', description: 'Indoor inverter with two distribution boards mounted above it.' },
  { file: 'pool-renovation', name: 'Pool renovation in progress', description: 'Drained pool with exposed surfaces and curved steps.' },
]
const flyers = [
  { file: 'backup-installation-flyer', name: 'Solar backup installation', description: 'An installation spotlight featuring an inverter, lithium battery, and four rooftop panels.' },
  { file: 'fascia-ceilings-flyer', name: 'Fascia, bargeboards & ceilings', description: 'Fibre cement and Chromadek fascia and bargeboards, plus eaves and interior ceilings.' },
  { file: 'roof-waterproofing-flyer', name: 'Roof waterproofing & resprays', description: 'Roof coatings, resprays, seamless gutters, and before-and-after examples.' },
  { file: 'electrical-renovations-flyer', name: 'Electrical work & renovations', description: 'Electrical installations, fault finding, gate motors, boreholes, and building upgrades.' },
  { file: 'solar-backup-flyer', name: 'Solar backup & off-grid systems', description: 'Scalable 4–15 kWh options for homes, farms, and businesses.' },
  { file: 'prepaid-meter-flyer', name: 'Prepaid electricity sub-meters', description: 'Compact prepaid sub-meter installations with anti-tamper protection.' },
]
const contacts: [IconName, string, string, string?][] = [
  ['phone', 'Phone / WhatsApp', phone, 'tel:+27716076252'],
  ['mail', 'Email', email, `mailto:${email}`],
  ['pin', 'Address', address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`],
  ['clock', 'Hours', 'Always Open'],
  ['facebook', 'Facebook', 'Smith Electrical & Renovation', 'https://www.facebook.com/search/pages/?q=Smith%20Electrical%20%26%20Renovation'],
]
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 py-2.5 text-sm font-extrabold transition-colors'
const yellow = `${button} bg-brand text-ink hover:bg-[#ffd145]`
const green = `${button} bg-whatsapp text-ink hover:bg-[#61e58f]`
const title = 'font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] font-extrabold tracking-[-0.045em]'
const pad = 'py-16 md:py-22'
const bubble = 'grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#fff4cf] text-ink'

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <div className={`mb-4 flex items-center gap-2.5 text-xs font-extrabold tracking-[.17em] uppercase ${light ? 'text-brand' : 'text-[#685000]'}`}><span className="h-0.5 w-6 bg-brand" />{children}</div>
}
function Logo() {
  return <a href="#home" aria-label="Smith Electrical and Renovation home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5">
    <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand text-ink"><Icon name="logo" size={25} /></span>
    <span className="flex flex-col"><strong className="font-display text-[19px] leading-none font-extrabold tracking-tight">SMITH</strong><span className="mt-1 text-xs leading-none font-bold whitespace-nowrap">Electrical &amp; Renovation</span></span>
  </a>
}
function Photo({ src, alt, className, eager = false, fit = 'cover' }: { src: string; alt: string; className: string; eager?: boolean; fit?: 'cover' | 'contain' }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={`${className} grid place-items-center bg-[#24272b] text-white`}><span className="flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-sm"><Icon name="image" size={18} /> Image unavailable</span></div>
    : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`${className} ${fit === 'contain' ? 'object-contain' : 'object-cover'}`} />
}
function MediaCard({ item, flyer = false }: { item: typeof projectPhotos[number]; flyer?: boolean }) {
  const src = `/images/showcase/${item.file}.webp`
  return <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-white">
    <a href={src} target="_blank" rel="noreferrer" aria-label={`View full ${flyer ? 'flyer' : 'photo'}: ${item.name} (opens in a new tab)`} className="group flex h-full flex-col focus-visible:-outline-offset-4">
      <Photo src={src} alt="" fit={flyer ? 'contain' : 'cover'} className={`w-full ${flyer ? 'aspect-[2/3] bg-ink' : 'aspect-[5/4] object-[center_60%]'}`} />
      <div className="flex flex-1 flex-col items-start p-4">
        <h3 className="font-display text-base leading-tight font-extrabold">{item.name}</h3>
        <p className="mt-2 mb-2 text-sm leading-relaxed text-muted">{item.description}</p>
        <span className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#685000] group-hover:underline">{flyer ? 'View flyer' : 'View photo'} <Icon name="arrow" size={16} /></span>
      </div>
    </a>
  </article>
}
function ContactForm({ proposal }: { proposal: boolean }) {
  const [draft, setDraft] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [proposal ? 'Hi Smith Electrical & Renovation, I’d like a maintenance proposal.' : 'Hi Smith Electrical & Renovation, I’d like a free quote.', '', `Name: ${data.get('name')}`, `Phone / WhatsApp: ${data.get('phone')}`, `Service: ${data.get('service')}`, `Location: ${data.get('location')}`, `Project details: ${data.get('details')}`].join('\n')
    const url = `${wa}?text=${encodeURIComponent(message)}`
    setDraft(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  const field = 'mt-2 min-h-12 w-full rounded-md border border-[#c9c9c7] bg-white px-3 py-2.5 text-sm font-medium text-ink placeholder:text-muted'
  return <form onSubmit={submit} onChange={() => { if (draft) setDraft('') }} className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-[0_8px_28px_#11131508] sm:p-8">
    <h3 className="font-display text-2xl font-extrabold tracking-tight">{proposal ? 'Request a Maintenance Proposal' : 'Request a Free Quote'}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">Tell us what you need. We’ll prepare a message for you to review and send in WhatsApp.</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-bold">Name<input name="name" required autoComplete="name" placeholder="Your full name" className={field} /></label>
      <label className="text-sm font-bold">Phone / WhatsApp Number<input name="phone" type="tel" required autoComplete="tel" placeholder="e.g. 071 234 5678" className={field} /></label>
      <label className="min-w-0 text-sm font-bold">Service Needed<select name="service" required defaultValue={proposal ? 'Property maintenance contract' : ''} className={field}><option value="" disabled>Select a service</option>{services.map(([, name]) => <option key={name}>{name}</option>)}{proposal && <option>Property maintenance contract</option>}</select></label>
      <label className="text-sm font-bold">Location / Area<input name="location" required placeholder="Suburb or town" className={field} /></label>
      <label className="text-sm font-bold sm:col-span-2">Project Details<textarea name="details" required rows={4} placeholder="Tell us a little about your project…" className={field} /></label>
    </div>
    <button className={`${yellow} mt-5 w-full`} type="submit">{proposal ? 'Request Maintenance Proposal' : 'Request Free Quote'}<Icon name="arrow" size={18} /></button>
    {draft && <p className="mt-4 text-sm text-muted" role="status">Your draft is ready. It won’t be sent until you send it in WhatsApp. <a href={draft} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-extrabold text-ink underline">Open WhatsApp again</a></p>}
  </form>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [project, setProject] = useState(0)
  const [proposal, setProposal] = useState(false)
  const selected = projects[project]
  const resetQuote = () => setProposal(false)
  function closeMenuAt(id: string) {
    setMenu(false)
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }
  return <div id="home">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-line bg-white" onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); document.getElementById('menu-toggle')?.focus() } }}>
      <div className={`${wrap} flex min-h-[74px] items-center justify-between gap-3 lg:gap-5`}>
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">{links.map(([label, id]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-semibold whitespace-nowrap hover:underline hover:underline-offset-4">{label}</a>)}</nav>
        <div className="flex items-center gap-2">
          <a href="#contact" onClick={resetQuote} className={`${yellow} hidden min-h-11 px-3.5 sm:inline-flex`}>Get a Free Quote <Icon name="arrow" size={17} /></a>
          <a href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={`${green} min-h-11 w-11 px-0`}><Icon name="whatsapp" size={23} /></a>
          <button id="menu-toggle" type="button" className="grid h-11 w-11 place-items-center rounded-md border border-line lg:hidden" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menu} className={`${wrap} max-h-[calc(100dvh-74px)] overflow-y-auto border-t border-line py-3 lg:hidden`}>
        {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => closeMenuAt(id)} className="flex min-h-11 items-center text-sm font-bold">{label}</a>)}
        <a href="#contact" onClick={() => { resetQuote(); closeMenuAt('contact') }} className={`${yellow} mt-2`}>Get a Free Quote <Icon name="arrow" size={17} /></a>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>
      <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-ink text-white">
        <Photo src="/images/solar-home.webp" alt="Modern home with rooftop solar panels and warmly lit windows at dusk" eager className="absolute inset-0 -z-20 h-full w-full object-[62%_center] md:object-center" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#111315_0%,#111315f2_24%,#11131587_55%,#11131519_100%)] max-md:bg-[linear-gradient(90deg,#111315f5,#111315b8)]" />
        <div className={`${wrap} relative py-[60px] sm:py-[74px] lg:py-[83px]`}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/35 bg-[#1d1c16] px-3 py-2 text-xs font-extrabold tracking-[.13em] text-brand uppercase"><Icon name="bolt" size={14} /> Powering Your Home, Business &amp; Future</div>
          <h1 id="hero-heading" className="max-w-[780px] font-display text-[clamp(2.5rem,5.2vw,4.45rem)] leading-[1.02] font-extrabold tracking-[-.055em]">Your All-in-One<br className="hidden sm:block" /> <span className="text-brand">Electrical, Solar</span><br className="hidden sm:block" /> <span className="text-brand">&amp; Renovation</span> Specialist</h1>
          <p className="mt-6 max-w-[550px] text-base leading-[1.75] font-medium text-[#f1f2f3] sm:text-[17px]">Quality workmanship for residential homes, estates, complexes, and commercial properties across Gauteng, Limpopo, Mpumalanga, North West &amp; Free State.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" onClick={resetQuote} className={yellow}>Get a Free Quote <Icon name="arrow" size={18} /></a>
            <a href={wa} target="_blank" rel="noreferrer" className={green}><Icon name="whatsapp" size={20} /> WhatsApp: {phone}</a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">{['Qualified & Experienced', 'COCs & SANS Compliance', 'Free Quotations'].map(item => <li key={item} className="flex items-center gap-1.5"><Icon name="check" size={15} className="text-brand" />{item}</li>)}</ul>
        </div>
      </section>
      <div className="border-b border-line bg-white">
        <ul className={`${wrap} grid grid-cols-2 gap-x-3 gap-y-5 py-6 md:grid-cols-4 md:gap-x-5`}>
          {trust.map(([icon, name, description]) => <li key={name} className="flex min-w-0 items-start gap-2.5 sm:items-center lg:gap-3">
            <span className={`${bubble} max-sm:h-9 max-sm:w-9`}><Icon name={icon} size={21} /></span>
            <div><strong className="block text-sm leading-[1.3] font-extrabold">{name}</strong><span className="mt-0.5 block text-sm leading-snug text-muted">{description}</span></div>
          </li>)}
        </ul>
      </div>
      <section id="services" tabIndex={-1} className={`bg-surface ${pad}`}>
        <div className={wrap}>
          <div className="mb-7 text-center"><div className="flex justify-center"><Eyebrow>What we do</Eyebrow></div><h2 className={title}>Our Core Services</h2><p className="mx-auto mt-4 max-w-[590px] leading-relaxed text-muted">From a quick repair to a full property upgrade, get the right trades under one roof.</p><a href="#flyers" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#685000] hover:underline">Browse service flyers <Icon name="arrow" size={16} /></a></div>
          <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {services.map(([icon, name, summary, items], index) => <article key={name} className="rounded-xl border border-line bg-white p-5 transition-colors hover:border-[#a47b00] sm:p-6">
              <div className="mb-4 flex items-start justify-between"><span className={bubble}><Icon name={icon} /></span><span className="font-display text-sm font-bold text-muted">{String(index + 1).padStart(2, '0')}</span></div>
              <h3 className="font-display text-xl leading-tight font-extrabold tracking-tight">{name}</h3><p className="mt-2 min-h-12 text-sm leading-relaxed text-muted">{summary}</p>
              <details className="group mt-3 border-t border-line"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 pt-1 text-sm font-extrabold [&::-webkit-details-marker]:hidden"><span>View services</span><Icon name="chevron" size={18} className="transition-transform group-open:rotate-180" /></summary>
                <ul className="space-y-2 pt-1 text-sm leading-relaxed text-muted">{items.split('|').map(item => <li key={item} className="flex gap-2"><Icon name="check" size={15} className="mt-0.5 text-[#795b00]" />{item}</li>)}</ul>
              </details>
            </article>)}
            <aside className="flex h-full min-h-[228px] flex-col items-start justify-center rounded-xl bg-ink p-6 text-white"><Icon name="phone" className="mb-4 text-brand" /><h3 className="font-display text-xl font-extrabold">Not sure where to start?</h3><p className="mt-2 text-sm leading-relaxed text-[#dedfe1]">Tell us what’s happening and we’ll help you find the right service.</p><a href="#contact" onClick={resetQuote} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-brand hover:underline">Talk to us <Icon name="arrow" size={17} /></a></aside>
          </div>
        </div>
      </section>
      <section id="estates" tabIndex={-1} className={`bg-ink text-white ${pad}`}>
        <div className={`${wrap} grid items-center gap-9 lg:grid-cols-2 lg:gap-14`}>
          <div className="relative min-w-0"><Photo src="/images/estate.webp" alt="Illustrative image of a contemporary townhouse estate" className="aspect-[5/4] w-full rounded-xl" /><div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-xs font-extrabold tracking-wider uppercase"><Icon name="building" size={16} className="text-brand" /> Property maintenance</div></div>
          <div><Eyebrow light>Estates &amp; commercial</Eyebrow><h2 className={title}>Estates, Complexes &amp; Property Developers</h2>
            <p className="mt-4 leading-relaxed text-[#dedfe1]">One contractor for planned property maintenance, facility management, and day-to-day repairs across residential and commercial sites.</p>
            <ul className="mt-5 grid gap-x-4 gap-y-2.5 text-sm font-semibold sm:grid-cols-2">{clients.map(client => <li key={client} className="flex items-center gap-2"><Icon name="check" size={16} className="text-brand" />{client}</li>)}</ul>
            <div className="mt-7 rounded-lg border border-[#685400] border-l-4 border-l-brand bg-[#25231b] p-5"><h3 className="font-display text-lg font-extrabold">Tailored Maintenance Contracts</h3><p className="mt-1 text-sm text-[#dedfe1]">Monthly, Quarterly, and Annual Plans Available</p><a href="#contact" onClick={() => setProposal(true)} className={`${yellow} mt-4`}>Request a Maintenance Proposal <Icon name="arrow" size={17} /></a></div>
          </div>
        </div>
      </section>
      <section id="work" tabIndex={-1} className={pad}>
        <div className={wrap}>
          <Eyebrow>Project showcase</Eyebrow><h2 className={title}>Our Work</h2><p className="mt-4 max-w-xl leading-relaxed text-muted">See our inverter and battery installations, and a pool renovation in progress.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{projectPhotos.map(item => <MediaCard key={item.file} item={item} />)}</div>
          <h3 className="mt-12 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Before, During &amp; After</h3><p className="mt-3 max-w-xl leading-relaxed text-muted">See what each stage of a typical project looks like, from preparation to the final finish.</p>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose a project">{projects.map((item, index) => <button type="button" key={item.name} aria-pressed={project === index} onClick={() => setProject(index)} className={`${button} border ${project === index ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:bg-surface'}`}>{item.name}</button>)}</div>
          <div className="mt-5" aria-live="polite">
            <p className="mb-4 text-sm text-muted">{selected.description}</p>
            <div className="grid gap-4 sm:grid-cols-3">{selected.stages.map((stage, index) => <figure key={`${project}-${index}`} className="overflow-hidden rounded-xl border border-line bg-surface">
              <div className="relative">{selected.images ? <Photo src={selected.images[index]} alt={`Illustrative tiling example: ${stage}`} className="aspect-[4/3] w-full" /> : <div className="grid aspect-[4/3] place-items-center bg-[#eae9e5]"><div className="flex flex-col items-center gap-2 text-sm font-semibold"><Icon name={project === 1 ? 'roof' : 'bolt'} size={39} />Photo placeholder</div></div>}
                <span className={`absolute top-3 left-3 rounded-sm px-2.5 py-1.5 text-xs font-extrabold tracking-widest uppercase ${index === 2 ? 'bg-brand text-ink' : 'bg-ink text-white'}`}>{['Before', 'During', 'After'][index]}</span></div>
              <figcaption className="p-4 text-sm font-bold">{stage}</figcaption>
            </figure>)}</div>
            <p className="mt-4 text-sm text-muted">Illustrative placeholders, not photographs of completed Smith projects.</p>
          </div>
        </div>
      </section>
      <section id="flyers" tabIndex={-1} aria-labelledby="flyers-title" className="border-t border-line bg-surface py-14 md:py-18">
        <div className={wrap}>
          <Eyebrow>Service guides</Eyebrow><h2 id="flyers-title" className={title}>Service Flyers</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">Browse our solar, electrical, roofing, and renovation flyers. Select any flyer to open the full-size image.</p>
          <div className="mt-7 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">{flyers.map(item => <MediaCard key={item.file} item={item} flyer />)}</div>
        </div>
      </section>
      <section id="why-us" tabIndex={-1} className={`border-y border-line bg-surface ${pad}`}>
        <div className={wrap}><div className="mb-8 text-center"><div className="flex justify-center"><Eyebrow>Why choose us</Eyebrow></div><h2 className={title}>One team. A job done right.</h2></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{benefits.map(([icon, name, description]) => <article key={name} className="flex items-start gap-4 rounded-lg border border-line bg-white p-5"><span className={bubble}><Icon name={icon} size={20} /></span><div><h3 className="font-display text-base font-extrabold">{name}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{description}</p></div></article>)}</div>
        </div>
      </section>
      <section aria-labelledby="areas-heading" className="border-b border-line bg-[#fffae9] py-9"><div className={`${wrap} flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-9`}>
        <h2 id="areas-heading" className="flex shrink-0 items-center gap-2 font-display text-xl font-extrabold"><Icon name="pin" /> Service Areas</h2>
        <ul className="flex flex-wrap gap-2">{areas.map(area => <li key={area} className="rounded-full border border-[#e6dba9] bg-white px-3 py-1.5 text-sm font-semibold">{area}</li>)}</ul>
      </div></section>
      <section id="contact" tabIndex={-1} className={`bg-surface ${pad}`}>
        <div className={`${wrap} grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14`}>
          <div className="min-w-0"><Eyebrow>Contact &amp; free quote</Eyebrow><h2 className={title}>Let’s talk about<br className="hidden lg:block" /> your project.</h2><p className="mt-4 max-w-md leading-relaxed text-muted">Need a repair, planning an upgrade, or looking for a maintenance partner? Tell us what you have in mind.</p>
            <address className="mt-6 grid gap-3 not-italic">{contacts.map(([icon, name, value, href]) => <div key={name} className="flex min-w-0 items-start gap-3"><span className={bubble}><Icon name={icon} size={20} /></span><div className="min-w-0"><strong className="block text-sm">{name}</strong>{href ? <a href={href} className="inline-flex min-h-11 items-center text-sm wrap-anywhere text-muted underline-offset-4 hover:underline">{value}</a> : <p className="mt-1 text-sm text-muted">{value}</p>}</div></div>)}</address>
            <a href={wa} target="_blank" rel="noreferrer" className={`${green} mt-5`}><Icon name="whatsapp" size={20} /> Chat on WhatsApp</a>
          </div>
          <ContactForm key={proposal ? 'proposal' : 'quote'} proposal={proposal} />
        </div>
      </section>
    </main>
    <footer className="bg-ink pt-12 pb-8 text-white"><div className={wrap}>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_.75fr_.9fr_1.2fr]">
        <div><Logo /><p className="mt-4 text-sm leading-relaxed text-[#dedfe1]">Powering Your Home, Business &amp; Future</p><p className="mt-2 text-sm text-[#dedfe1]">Reg. No. 2026/688990/07</p></div>
        <div><h2 className="font-display text-base font-extrabold">Quick Links</h2><ul className="mt-2">{[...links, ['Service Flyers', 'flyers']].map(([label, id]) => <li key={id}><a className="inline-flex min-h-11 items-center text-sm text-[#dedfe1] hover:text-brand" href={`#${id}`}>{label}</a></li>)}</ul></div>
        <div><h2 className="font-display text-base font-extrabold">Service Areas</h2><p className="mt-3 text-sm leading-[1.9] text-[#dedfe1]">{areas.join(' • ')}</p></div>
        <div className="min-w-0"><h2 className="font-display text-base font-extrabold">Get in Touch</h2><a href="tel:+27716076252" className="mt-1 inline-flex min-h-11 items-center text-sm text-[#dedfe1] hover:text-brand">{phone}</a><br /><a href={`mailto:${email}`} className="inline-flex min-h-11 items-center text-sm wrap-anywhere text-[#dedfe1] hover:text-brand">{email}</a><p className="mt-1 text-sm leading-relaxed text-[#dedfe1]">{address}</p><p className="mt-3 text-sm font-bold text-brand">Always Open</p></div>
      </div>
      <div className="mt-8 border-t border-[#404246] pt-6 pr-14 text-sm text-[#dedfe1]">© {new Date().getFullYear()} Smith Electrical &amp; Renovation.</div>
    </div></footer>
    <a href={wa} target="_blank" rel="noreferrer" aria-label="Chat with Smith Electrical & Renovation on WhatsApp" className="fixed right-4 bottom-4 z-20 grid h-[54px] w-[54px] place-items-center rounded-full border border-[#14723a] bg-whatsapp text-ink shadow-[0_5px_18px_#0004] transition-colors hover:bg-[#61e58f] sm:right-6 sm:bottom-6"><Icon name="whatsapp" size={29} /></a>
  </div>
}
