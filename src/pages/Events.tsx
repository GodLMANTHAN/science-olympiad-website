import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { events, categories } from '../data/events';
import EventCard from '../components/EventCard';
export default function Events() {
 const [params,setParams] = useSearchParams();
 const [query,setQuery] = useState('');
 const [year,setYear] = useState(params.get('year') || 'all');
 const [category,setCategory] = useState(params.get('category') || 'all');
 const filtered = useMemo(()=>events.filter(e=>{
   const q=query.toLowerCase().trim();
   const matchesText=!q || [e.name,e.summary,e.category,...e.topics].join(' ').toLowerCase().includes(q);
   return matchesText && (year==='all'||String(e.year)===year) && (category==='all'||e.category===category);
 }),[query,year,category]);
 const clear=()=>{setQuery('');setYear('all');setCategory('all');setParams({});};
 return <div className="page container"><div className="page-intro"><div className="eyebrow">THE EVENT LIBRARY</div><h1>Find your next<br/><em>challenge.</em></h1><p>Search the event editions in both supplied rule collections. Filter by year or subject to find the event information you need.</p></div><div className="filter-panel"><label className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search events, topics or subjects..."/><kbd>/</kbd></label><div className="filter-row"><label><span><SlidersHorizontal size={14}/> COLLECTION</span><select value={year} onChange={e=>{setYear(e.target.value);setParams(p=>{const n=new URLSearchParams(p);e.target.value==='all'?n.delete('year'):n.set('year',e.target.value);return n;})}}><option value="all">All editions</option><option value="2027">2027 Elementary</option><option value="2026">2026 WOSO</option></select></label><label><span>CATEGORY</span><select value={category} onChange={e=>{setCategory(e.target.value);setParams(p=>{const n=new URLSearchParams(p);e.target.value==='all'?n.delete('category'):n.set('category',e.target.value);return n;})}}><option value="all">All subjects</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label><button className="clear-filter" onClick={clear}><X size={15}/> Clear filters</button></div></div><div className="results-heading"><span><strong>{filtered.length}</strong> event versions found</span><span>Showing source-based summaries</span></div>{filtered.length?<div className="event-grid">{filtered.map(e=><EventCard key={e.id} event={e}/>)}</div>:<div className="empty-state"><Search size={30}/><h3>No matching events</h3><p>Try another keyword or clear your filters.</p><button className="button button-primary" onClick={clear}>Clear search</button></div>}</div>;
}
