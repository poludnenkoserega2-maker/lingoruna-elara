import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const languages=[['🇷🇺','Русский'],['🇹🇯','Тоҷикӣ'],['🇬🇧','English'],['🇵🇱','Polski'],['🇺🇦','Українська']];

function App(){
 const [lang,setLang]=useState('Русский');
 const [started,setStarted]=useState(false);
 return <main className="app">
   <header><div className="brand"><span className="rune">✦</span><div><b>LINGORUNA</b><small>ELARA</small></div></div><button className="profile">☰</button></header>
   {!started ? <section className="hero">
     <div className="moon"></div><div className="mascot">🐾</div>
     <p className="eyebrow">ТВОЁ ЯЗЫКОВОЕ ПРИКЛЮЧЕНИЕ</p>
     <h1>Открой мир<br/><em>через языки</em></h1>
     <p className="lead">Учись через историю, задания и живую практику. Твой спутник Барсик уже ждёт.</p>
     <div className="languageRow">{languages.map(([flag,name])=><button key={name} onClick={()=>setLang(name)} className={lang===name?'active':''}><span>{flag}</span>{name}</button>)}</div>
     <button className="start" onClick={()=>setStarted(true)}>Начать приключение <span>→</span></button>
     <p className="hint">Выбран язык: {lang}</p>
   </section> : <section className="dashboard">
     <p className="eyebrow">ГЛАВА 1 · ПЕРВЫЙ ШАГ</p><h1>Добро пожаловать<br/><em>в Элару</em></h1>
     <div className="card"><span className="icon">🗺️</span><div><b>Первое задание</b><p>Познакомься с миром и выучи первые 5 слов.</p></div><strong>0/5</strong></div>
     <div className="card"><span className="icon">🐈</span><div><b>Барсик</b><p>Твой помощник будет рядом во время обучения.</p></div><strong>LVL 1</strong></div>
     <button className="start" onClick={()=>setStarted(false)}>← На главную</button>
   </section>}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
