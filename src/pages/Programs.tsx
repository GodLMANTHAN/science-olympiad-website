import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { programs } from '../data/programs';
import { events } from '../data/events';
export default function Programs() {
 return <div className="page container"><div className="page-intro"><div className="eyebrow">THE SOURCE COLLECTIONS</div><h1>Explore the<br/><em>rule collections.</em></h1><p>The supplied PDFs represent two distinct editions. Their event versions are kept separate so seasonal differences are not lost.</p></div><div className="program-grid program-grid-page">{programs.map((p,i)=><Link to={`/programs/${p.id}`} className={`program-card ${i===0?'program-blue':'program-violet'}`} key={p.id}><div className="program-card-top"><span className="program-year">{p.year}</span><span className="arrow-circle"><ArrowRight size={18}/></span></div><div><div className="program-kicker">{p.subtitle}</div><h3>{p.title}</h3><p>{p.description}</p></div><div className="program-card-foot"><strong>{events.filter(e=>e.programId===p.id).length} EVENT VERSIONS</strong><span>Open collection</span></div></Link>)}</div><div className="info-banner"><FileText size={20}/><p><strong>Source-aware content.</strong> Event summaries are paraphrased from the supplied documents. Check the cited page range on each event before treating the information as final competition guidance.</p></div></div>
}
