import { Link } from 'react-router-dom';
import { ArrowRight, Atom, BookOpen, Boxes, BrainCircuit, FlaskConical, Orbit, Search, Trophy } from 'lucide-react';
import ScienceScene from '../components/ScienceScene';
import { programs } from '../data/programs';
import { events } from '../data/events';

const categoryTiles = [
  { name: 'Biology & Life Science', icon: FlaskConical, color: 'mint' },
  { name: 'Engineering & Design', icon: Boxes, color: 'blue' },
  { name: 'Computer Science & AI', icon: BrainCircuit, color: 'violet' },
  { name: 'Earth & Space Science', icon: Orbit, color: 'gold' },
];

export default function Home() {
  return <>
    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse-dot"/> A WORLD OF DISCOVERY</div>
        <h1>Curiosity builds<br/><em>what comes next.</em></h1>
        <p className="hero-lede">Explore Science Olympiad events, understand the rules and discover the ideas behind every challenge.</p>
        <div className="hero-actions"><Link className="button button-primary" to="/events">Explore events <ArrowRight size={17}/></Link><Link className="button button-ghost" to="/programs">View collections</Link></div>
        <div className="hero-meta"><span><strong>{events.length}</strong> event editions</span><i/><span><strong>{new Set(events.map(e=>e.name)).size}</strong> unique events</span><i/><span><strong>2</strong> rule collections</span></div>
      </div>
      <div className="hero-art"><div className="art-glow"/><ScienceScene/><div className="floating-label label-top"><span className="tiny-orb"/> SCIENCE / ENGINEERING</div><div className="floating-label label-bottom">EXPLORE · TEST · DISCOVER</div></div>
      <div className="hero-scroll">SCROLL TO EXPLORE <span/></div>
    </section>

    <section className="section container">
      <div className="section-heading"><div><div className="eyebrow">01 / COLLECTIONS</div><h2>Two rule collections.<br/><em>One place to explore.</em></h2></div><Link className="text-link" to="/programs">View all collections <ArrowRight size={16}/></Link></div>
      <div className="program-grid">{programs.map((p,i)=><Link to={`/programs/${p.id}`} className={`program-card ${i===0?'program-blue':'program-violet'}`} key={p.id}><div className="program-card-top"><span className="program-year">{p.year}</span><span className="arrow-circle"><ArrowRight size={18}/></span></div><div><div className="program-kicker">{p.subtitle}</div><h3>{p.title}</h3><p>{p.description}</p></div><div className="program-card-foot"><strong>{p.count} EVENTS</strong><span>Explore collection</span></div></Link>)}</div>
    </section>

    <section className="category-section"><div className="container"><div className="section-heading"><div><div className="eyebrow">02 / DISCOVER BY SUBJECT</div><h2>Find your field<br/><em>of fascination.</em></h2></div><p className="section-note">From living systems to data structures, explore the subjects represented across the supplied rule collections.</p></div><div className="category-grid">{categoryTiles.map(({name,icon:Icon,color})=><Link to={`/events?category=${encodeURIComponent(name)}`} className={`category-card ${color}`} key={name}><span className="category-icon"><Icon size={25}/></span><span>{name}</span><ArrowRight size={18}/></Link>)}</div></div></section>

    <section className="section container feature-row"><div className="feature-visual"><div className="feature-orbit orbit-a"/><div className="feature-orbit orbit-b"/><div className="feature-core"><Atom size={74}/></div><span className="feature-caption">IDEAS IN MOTION</span></div><div className="feature-copy"><div className="eyebrow">03 / BUILT FOR EXPLORATION</div><h2>More than a list<br/>of event names.</h2><p>Every event has its own format, participant requirements, materials, procedures and scoring. Explore those details in one consistent, searchable experience.</p><ul><li><BookOpen size={17}/> Event-by-event information</li><li><Search size={17}/> Search and subject filters</li><li><Trophy size={17}/> Scoring and tiebreaker summaries</li></ul><Link className="button button-primary" to="/events">Browse the event library <ArrowRight size={16}/></Link></div></section>

    <section className="bottom-cta"><div className="container bottom-cta-inner"><div><div className="eyebrow">START EXPLORING</div><h2>Science rewards<br/><em>the curious.</em></h2></div><Link className="button button-light" to="/events">Open event explorer <ArrowRight size={17}/></Link></div></section>
  </>;
}
