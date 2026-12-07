import { ArrowUpRight, Clock3, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ScienceEvent } from '../types/events';
const colors: Record<string,string> = { 'Biology & Life Science':'mint','Engineering & Design':'blue','Computer Science & AI':'violet','Earth & Space Science':'gold','Physics & Physical Science':'blue','Mathematics & Data':'mint','Forensic Science':'violet','Finance & Accounting':'gold' };
export default function EventCard({event}:{event:ScienceEvent}) {
 return <Link to={`/events/${event.id}`} className="event-card"><div className="event-card-top"><span className={`category-pill ${colors[event.category]||'blue'}`}>{event.category}</span><span className="event-year">{event.year}</span></div><h3>{event.name}</h3><p>{event.summary}</p><div className="event-meta"><span><Users size={14}/>{event.teamSize}</span><span><Clock3 size={14}/>{event.duration}</span></div><div className="event-card-bottom"><span>{event.format}</span><span className="card-arrow"><ArrowUpRight size={17}/></span></div></Link>;
}
