import React, {useEffect, useRef, useState} from 'react';
import api from '../services/api';

export default function Chat({ sessionId: initialSessionId, onCreate }){
  const [sessionId, setSessionId] = useState(initialSessionId);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const eventSourceRef = useRef(null);

  useEffect(()=> setSessionId(initialSessionId), [initialSessionId]);

  async function createSession(){
    // simple create session via backend seed helper
    const res = await fetch('/api/chat/create-session', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ title:'Demo session' }) });
    const data = await res.json();
    setSessionId(data.sessionId);
    onCreate && onCreate(data.sessionId);
  }

  function startEventSource(){
    if(!sessionId) return;
    if(eventSourceRef.current){ eventSourceRef.current.close(); eventSourceRef.current = null; }
    const es = new EventSource('/api/chat/stream-sse?sessionId=' + sessionId);
    eventSourceRef.current = es;
    es.onmessage = (e)=>{
      try{
        const d = JSON.parse(e.data);
        if(d.delta){
          // append delta to last assistant message or create one
          setMessages(prev=>{
            const last = prev[prev.length-1];
            if(!last || last.role !== 'assistant'){
              return [...prev, { role:'assistant', text: d.delta }];
            }else{
              const copy = [...prev];
              copy[copy.length-1] = { ...last, text: last.text + d.delta };
              return copy;
            }
          });
        }
        if(d.done){
          // stream finished
        }
      }catch(err){ console.error('es parse', err); }
    };
    es.onerror = (err)=>{ console.error('es error', err); es.close(); };
  }

  useEffect(()=>{
    return ()=>{ if(eventSourceRef.current) eventSourceRef.current.close(); };
  },[]);

  async function send(){
    if(!sessionId){ alert('Create session first'); return; }
    setMessages(prev => [...prev, { role:'user', text: input }]);
    setInput('');
    // POST to stream endpoint which will stream server->client via SSE endpoint
    fetch('/api/chat/stream', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ sessionId, input }) }).catch(e=>console.error(e));
    // start SSE client to receive the stream (for demo we open a per-session SSE)
    startEventSource();
  }

  return (
    <div style={{maxWidth:700}}>
      <div style={{marginBottom:10}}>
        <button onClick={createSession}>Create Session</button>
        <span style={{marginLeft:10}}> session: {sessionId || '—'}</span>
      </div>
      <div style={{border:'1px solid #ddd', padding:10, minHeight:200}}>
        {messages.map((m,i)=>(
          <div key={i} style={{margin:'6px 0'}}><b>{m.role}:</b> <span style={{whiteSpace:'pre-wrap'}}>{m.text}</span></div>
        ))}
      </div>
      <div style={{marginTop:8}}>
        <textarea value={input} onChange={e=>setInput(e.target.value)} rows={4} style={{width:'100%'}} />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}
