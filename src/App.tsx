import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Programs from './pages/Programs';
import ProgramDetail from './pages/ProgramDetail';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Compare from './pages/Compare';
import Resources from './pages/Resources';
import About from './pages/About';
export default function App(){return <HashRouter><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="programs" element={<Programs/>}/><Route path="programs/:programId" element={<ProgramDetail/>}/><Route path="events" element={<Events/>}/><Route path="events/:eventId" element={<EventDetail/>}/><Route path="compare" element={<Compare/>}/><Route path="resources" element={<Resources/>}/><Route path="about" element={<About/>}/><Route path="*" element={<div className="container page"><h1>Page not found</h1><a href="#/">Return home</a></div>}/></Route></Routes></HashRouter>}
