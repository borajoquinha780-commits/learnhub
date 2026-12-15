import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');
async function get(path, signal) {
  const response = await fetch(API + path, { signal });
  if (!response.ok) throw new Error('Não foi possível carregar os dados (HTTP ' + response.status + ').');
  return response.json();
}
function Navbar() {
  return <header className="header"><nav className="wrap nav" aria-label="Principal"><a className="brand" href="./index.html">Learn<span>Hub</span></a><div className="links"><a href="./index.html">Apresentação</a><a href="#/courses">Catálogo</a></div></nav></header>;
}
function StatusMessage({type,children}) {
  return <div className={'status '+(type==='error'?'error':'')} role={type==='error'?'alert':'status'}>{children}</div>;
}
function CourseCard({course}) {
  return <article className="card course"><h2>{course.title}</h2><p>{course.description}</p><a className="button" href={'#/courses/'+course.id}>Ver detalhes<span className="sr-only"> de {course.title}</span></a></article>;
}
function useLoad(load, key) {
  const [state,setState]=useState({status:'loading'});
  const [attempt,retry]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    setState({status:'loading'});
    load(controller.signal).then(data=>{if(!controller.signal.aborted)setState({status:'success',data});}).catch(error=>{if(!controller.signal.aborted)setState({status:'error',message:error.message});});
    return ()=>controller.abort();
  },[key,attempt]);
  return [state,()=>retry(n=>n+1)];
}
function Catalog() {
  const [query,setQuery]=useState('');
  const [state,retry]=useLoad(signal=>get('/courses',signal),'catalog');
  const courses=state.status==='success'?state.data.filter(c=>c.title.toLocaleLowerCase('pt-PT').includes(query.toLocaleLowerCase('pt-PT').trim())):[];
  return <><h1>Catálogo de cursos</h1><p>Explora os cursos e escolhe o que queres aprender.</p><div className="toolbar"><label className="search">Pesquisar por título<input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Ex.: HTML"/></label><button className="secondary" onClick={()=>setQuery('')}>Limpar pesquisa</button></div>
  {state.status==='loading'&&<StatusMessage>Carregando cursos…</StatusMessage>}
  {state.status==='error'&&<StatusMessage type="error">{state.message} Confirma se a API está em execução. <button className="secondary" onClick={retry}>Tentar novamente</button></StatusMessage>}
  {state.status==='success'&&(courses.length?<><p role="status">{courses.length} curso(s)</p><div className="cards">{courses.map(course=><CourseCard key={course.id} course={course}/>)}</div></>:<StatusMessage>Nenhum curso encontrado.</StatusMessage>)}</>;
}
function Detail({id}) {
  const [state,retry]=useLoad(async signal=>{
    const [course, modules]=await Promise.all([get('/courses/'+id,signal),get('/courses/'+id+'/modules',signal)]);
    const contents=await Promise.all(modules.map(async module=>({...module,lessons:await get('/modules/'+module.id+'/lessons',signal)})));
    return {course,modules:contents};
  },id);
  return <><a className="back" href="#/courses">← Voltar ao catálogo</a>
  {state.status==='loading'&&<StatusMessage>Carregando detalhes…</StatusMessage>}
  {state.status==='error'&&<StatusMessage type="error">{state.message} <button className="secondary" onClick={retry}>Tentar novamente</button></StatusMessage>}
  {state.status==='success'&&<><h1>{state.data.course.title}</h1><p>{state.data.course.description}</p>{state.data.course.User&&<p>Instrutor: {state.data.course.User.name}</p>}<h2>Conteúdos do curso</h2>{state.data.modules.length===0?<StatusMessage>Este curso ainda não tem módulos.</StatusMessage>:state.data.modules.map(module=><article className="card module" key={module.id}><h3>{module.title}</h3>{module.lessons.length?<ul>{module.lessons.map(lesson=><li key={lesson.id}>{lesson.title}</li>)}</ul>:<p>Sem aulas.</p>}</article>)}</>}
  </>;
}
function App() {
  const [route,setRoute]=useState(location.hash||'#/courses');
  const main=useRef(null);
  useEffect(()=>{const update=()=>{setRoute(location.hash||'#/courses');main.current?.focus();};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);
  const match=route.match(/^#\/courses\/(\d+)$/);
  return <><a className="skip" href="#main" onClick={event=>{event.preventDefault();main.current?.focus();}}>Saltar para o conteúdo</a><Navbar/><main id="main" ref={main} tabIndex={-1} className="wrap section main-app">{match?<Detail key={match[1]} id={match[1]}/>:<Catalog/>}</main><footer><div className="wrap">LearnHub · Projeto académico</div></footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
