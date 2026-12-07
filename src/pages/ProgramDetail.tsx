import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, FileText } from 'lucide-react';
import { programs } from '../data/programs';
import { events } from '../data/events';
import EventCard from '../components/EventCard';
export default function ProgramDetail() {
 const { programId } = useParams();
 const program = programs.find(p=>p.id===programId);
 if (!program) return <div className="container page"><h1>Collection not found</h1><Link to="/programs">Back to collections</Link></div>;
 const list = events.filter(e=>e.programId===program.id);
 return <div className="page container"><Link to="/programs" className="back-link"><ArrowLeft size={16}/> All collections</Link><div className="page-intro compact"><div className="eyebrow">{program.year} / RULE COLLECTION</div><h1>{program.title}<br/><em>{program.year}</em></h1><p>{program.description}</p><div className="detail-chips"><span><CalendarDays size={15}/>{program.year}</span><span><FileText size={15}/>{program.document}</span><span>{list.length} event versions</span></div></div><div className="event-grid">{list.map(e=><EventCard key={e.id} event={e}/>)}</div></div>;
}
