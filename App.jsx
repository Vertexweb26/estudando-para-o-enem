
import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import QUESTOES from "./data/questions";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function useLocalState(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(state)); }, [key, state]);
  return [state, setState];
}

export default function App(){
  const [user, setUser] = useLocalState("estudo_user", null);
  const [history, setHistory] = useLocalState("estudo_history", []);
  const [medals, setMedals] = useLocalState("estudo_medals", []);
  const navigate = useNavigate();

  useEffect(()=>{ document.title = "Estudando para o Enem"; },[]);

  function login(nick){
    setUser({nick});
    navigate("/");
  }
  function logout(){ setUser(null); navigate("/login"); }

  function addSession(area, score, total){
    const date = new Date().toLocaleString();
    const percent = total? Math.round((score/total)*100):0;
    const entry = {date, area, score, total, percent, user:user?.nick||"anon"};
    setHistory(h=>[...h, entry]);
    // check medals
    const newMedals = [...medals];
    if(percent>=80 && !newMedals.includes("🏅 Ouro")) newMedals.push("🏅 Ouro");
    if(percent>=60 && !newMedals.includes("🥈 Prata")) newMedals.push("🥈 Prata");
    if(percent>=40 && !newMedals.includes("🥉 Bronze")) newMedals.push("🥉 Bronze");
    setMedals(newMedals);
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h2>Estudando para o Enem</h2>
          <div className="small">Tema pastel cream • Minimal</div>
        </div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/estudo">Estudo</Link>
          <Link to="/simulado">Simulado</Link>
          <Link to="/historico">Histórico</Link>
          <Link to="/pomodoro">Pomodoro</Link>
          {user? <button className="btn" onClick={logout}>Sair</button> : <Link className="btn" to="/login">Entrar</Link>}
        </nav>
      </header>

      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/" element={<Home user={user} history={history} medals={medals} />} />
        <Route path="/estudo" element={<Estudo addSession={addSession} />} />
        <Route path="/simulado" element={<Simulado addSession={addSession} />} />
        <Route path="/historico" element={<Historico history={history} medals={medals} setHistory={(h)=>setHistory(h)} />} />
        <Route path="/pomodoro" element={<Pomodoro />} />
      </Routes>

      <footer className="footer card">Feito com ❤️ — Estudando para o Enem</footer>
    </div>
  );
}

function Login({onLogin}){
  const [nick, setNick] = useState("");
  return (
    <div className="card" style={{maxWidth:480, margin:"20px auto"}}>
      <h3>Entrar</h3>
      <input className="input" placeholder="Seu apelido" value={nick} onChange={e=>setNick(e.target.value)} />
      <div style={{marginTop:10}}>
        <button className="btn" onClick={()=>{ if(!nick.trim()){ alert('Digite um apelido'); return;} onLogin(nick.trim()); }}>Entrar</button>
      </div>
    </div>
  );
}

function Home({user, history, medals}){
  const recent = history.slice(-5).reverse();
  return (
    <div className="grid">
      <div>
        <div className="card">
          <h3>Olá {user?.nick || 'visitante'}</h3>
          <p className="small">Use os menus para navegar entre Estudo, Simulado e Pomodoro.</p>
        </div>

        <div className="card" style={{marginTop:12}}>
          <h4>Atalhos rápidos</h4>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <Link to="/estudo" className="btn">Ir para Estudo</Link>
            <Link to="/simulado" className="btn">Fazer Simulado</Link>
            <Link to="/pomodoro" className="btn">Abrir Pomodoro</Link>
          </div>
        </div>

        <div className="card" style={{marginTop:12}}>
          <h4>Medalhas</h4>
          <div style={{fontSize:20}}>{medals.length? medals.join(' '): 'Nenhuma ainda'}</div>
        </div>
      </div>

      <aside className="sidebar card">
        <h4>Histórico recente</h4>
        <div className="list small">
          {recent.length===0? <div className="small">Sem registros</div> : recent.map((r,i)=>(<div key={i}>{r.date} • {r.area}: {r.score}/{r.total} ({r.percent}%)</div>))}
        </div>
      </aside>
    </div>
  );
}

function Estudo({addSession}){
  const [area, setArea] = useState("matematica");
  const [cards] = useState(QUESTOES);
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const list = cards[area]||[];

  return (
    <div className="grid">
      <div>
        <div className="card">
          <h3>Flashcards • {area}</h3>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <button className="btn" onClick={()=>setArea("matematica")}>Matemática</button>
            <button className="btn" onClick={()=>setArea("linguagens")}>Linguagens</button>
            <button className="btn" onClick={()=>setArea("humanas")}>Humanas</button>
            <button className="btn" onClick={()=>setArea("natureza")}>Natureza</button>
          </div>
          <div style={{marginTop:12}} className="flashcard" onClick={()=>setShow(s=>!s)}>
            {list.length===0? <div className="small">Sem cards</div> : <>
              <div>{show? list[index].options? list[index].options[list[index].correct]: list[index].a : list[index].q}</div>
              <div className="small" style={{marginTop:8}}>Toque no cartão para ver/ocultar</div>
            </>}
          </div>
          <div style={{display:'flex',justifyContent:'space-between',marginTop:8}}>
            <button onClick={()=>setIndex(i=>Math.max(0,i-1))} className="btn">Anterior</button>
            <div className="small">{index+1}/{list.length}</div>
            <button onClick={()=>setIndex(i=>(i+1)%list.length)} className="btn">Próximo</button>
          </div>
        </div>

        <div className="card" style={{marginTop:12}}>
          <h4>Quiz rápido</h4>
          <MiniQuiz area={area} addSession={addSession} />
        </div>
      </div>

      <aside className="sidebar card">
        <h4>Dicas</h4>
        <div className="small">Estude em blocos de 25min e faça pausas curtas. Use o Pomodoro na aba dedicada.</div>
      </aside>
    </div>
  );
}

function MiniQuiz({area, addSession}){
  const list = QUESTOES[area]||[];
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  function check(){
    if(selected===null) return alert('Escolha uma opção');
    const correct = selected===list[i].correct;
    if(correct) setScore(s=>s+1);
    setAnswered(a=>a+1);
    setFeedback(correct? 'Correto!': `Errado. Resp: ${list[i].options[list[i].correct]}`);
  }
  function next(){
    setSelected(null); setFeedback(null); setI(p=>(p+1)%list.length);
  }
  function finish(){
    addSession(area, score, answered||list.length);
    alert(`Você acertou ${score} de ${answered||list.length}`);
    setScore(0); setAnswered(0); setI(0); setSelected(null); setFeedback(null);
  }

  if(list.length===0) return <div className="small">Sem questões nesta área</div>;
  return (
    <div>
      <div>{list[i].q}</div>
      <div style={{marginTop:8}}>
        {list[i].options.map((opt,j)=>(
          <div key={j} style={{marginTop:6}}>
            <label style={{display:'block',background:selected===j? '#eee':'transparent',padding:8,borderRadius:8,cursor:'pointer'}}>
              <input type="radio" name="opt" checked={selected===j} onChange={()=>setSelected(j)} /> {' '}{String.fromCharCode(65+j)}) {opt}
            </label>
          </div>
        ))}
      </div>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        <button className="btn" onClick={check}>Verificar</button>
        <button className="btn" onClick={next}>Próxima</button>
        <button className="btn" onClick={finish}>Finalizar</button>
      </div>
      {feedback && <div className="small" style={{marginTop:8}}>{feedback}</div>}
    </div>
  );
}

function Simulado({addSession}){
  const all = [].concat(QUESTOES.matematica, QUESTOES.linguagens, QUESTOES.humanas, QUESTOES.natureza);
  const [answers, setAnswers] = useState(Array(all.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(60*all.length/2); // approx 30s per question
  useEffect(()=>{ const t = setInterval(()=> setTimeLeft(tl=> { if(tl<=1){ clearInterval(t); submit(); return 0;} return tl-1; }); return ()=>clearInterval(t); },[]);

  function select(index,opt){ const copy=[...answers]; copy[index]=opt; setAnswers(copy); }
  function submit(){ let score=0; for(let i=0;i<all.length;i++){ if(answers[i]===all[i].correct) score++; } addSession('Simulado ENEM', score, all.length); alert(`Simulado finalizado. Acertos: ${score}/${all.length}`); }

  return (
    <div className="card">
      <h3>Simulado ENEM</h3>
      <div className="small">Tempo restante: {Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}</div>
      <div style={{maxHeight:360, overflow:'auto', marginTop:8}}>
        {all.map((q,idx)=>(
          <div key={idx} style={{marginBottom:12}}>
            <div><strong>{idx+1}.</strong> {q.q}</div>
            <div style={{marginTop:6}}>
              {q.options.map((opt,j)=>(
                <label key={j} style={{display:'block',padding:6,background:answers[idx]===j? '#eee':'transparent',borderRadius:8,cursor:'pointer',marginTop:6}}>
                  <input type="radio" checked={answers[idx]===j} onChange={()=>select(idx,j)} /> {' '}{String.fromCharCode(65+j)}) {opt}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:8,display:'flex',gap:8}}>
        <button className="btn" onClick={submit}>Enviar Simulado</button>
      </div>
    </div>
  );
}

function Historico({history, medals, setHistory}){
  const dataByArea = Object.values(history.reduce((acc,h)=>{ acc[h.area]=acc[h.area]||{area:h.area,acertos:0,total:0}; acc[h.area].acertos+=h.score; acc[h.area].total+=h.total; return acc; },{}));
  const lineData = history.map(h=>({date:h.date, score:h.score, total:h.total}));
  function exportCSV(){ if(history.length===0) return alert('Sem histórico'); const header='Data,Área,Acertos,Total,Percent\\n'; const body = history.map(h=>`${h.date},${h.area},${h.score},${h.total},${h.percent}`).join('\\n'); const blob = new Blob([header+body],{type:'text/csv'}); const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='historico.csv'; a.click(); URL.revokeObjectURL(url); }
  function reset(){ if(confirm('Apagar histórico?')) setHistory([]); }
  return (
    <div className="grid">
      <div>
        <div className="card">
          <h3>Histórico</h3>
          <button className="btn" onClick={exportCSV}>Exportar CSV</button>
          <button className="btn" onClick={reset} style={{marginLeft:8}}>Resetar</button>
          <div style={{marginTop:12}}>
            {history.length===0? <div className="small">Sem registros</div> : history.map((h,i)=>(<div key={i} className="small">{h.date} • {h.area}: {h.score}/{h.total} ({h.percent}%)</div>))}
          </div>
        </div>
      </div>
      <aside className="card sidebar">
        <h4>Gráficos</h4>
        <div style={{height:180}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataByArea}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="area" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="acertos" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{height:180, marginTop:12}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </aside>
    </div>
  );
}

function Pomodoro(){
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(()=>{ let t; if(running) t=setInterval(()=>{ setSeconds(s=>{ if(s===0){ if(minutes===0){ clearInterval(t); setRunning(false); return 0;} setMinutes(m=>m-1); return 59;} return s-1; }); },1000); return ()=>clearInterval(t); },[running, minutes]);
  function reset(min=25){ setMinutes(min); setSeconds(0); setRunning(false); }
  return (
    <div className="card">
      <h3>Pomodoro</h3>
      <div style={{fontFamily:'monospace',fontSize:28}}>{String(minutes).padStart(2,'0')}:{String(seconds).padStart(2,'0')}</div>
      <div style={{marginTop:8}}>
        <button className="btn" onClick={()=>setRunning(r=>!r)}>{running? 'Pausar':'Iniciar'}</button>
        <button className="btn" onClick={()=>reset(5)} style={{marginLeft:8}}>Break 5'</button>
      </div>
    </div>
  );
}
