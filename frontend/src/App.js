import React, {useEffect, useState} from 'react';
import Chat from './components/Chat';
import axios from 'axios';
export default function App(){
  const [sessionId, setSessionId] = useState(null);
  useEffect(()=>{
    // create or get demo session via seed endpoint
    axios.get('/api/seed').then(r=>{
      // seed endpoint prints session id to server logs; for demo we'll fetch sessions from mongodb not implemented
      // create a session via API fallback - simple create
      axios.post('/api/chat/create-session', { title: 'Demo session' }).then(res=> setSessionId(res.data.sessionId)).catch(()=>{
        // fallback: prompt the user to create session manually
        const sid = prompt('Enter sessionId (or leave blank to use demo seed)');
        if(sid) setSessionId(sid);
      });
    }).catch(()=>{});
  },[]);
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <h2>Nimbus — Chat Demo</h2>
      {!sessionId && <p>Click "Create Session" to start.</p>}
      <Chat sessionId={sessionId} onCreate={(id)=>setSessionId(id)} />
    </div>
  );
}
