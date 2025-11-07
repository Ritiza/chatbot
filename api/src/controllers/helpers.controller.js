const Session = require('../models/session.model');
const Message = require('../models/message.model');
const MockProvider = require('../providers/mock.provider');
const providerMap = { mock: new MockProvider() };

async function createSession(req, res){
  const { title } = req.body || {};
  const s = await Session.create({ title: title || 'Session created from frontend', provider:'mock' });
  await Message.create({ sessionId: s._id, role:'system', text: 'You are a helpful assistant.' });
  res.json({ sessionId: s._id });
}

async function streamSSE(req, res){
  const sessionId = req.query.sessionId;
  if(!sessionId) return res.status(400).json({error:'sessionId missing'});
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive'
  });
  res.flushHeaders && res.flushHeaders();
  const ping = setInterval(()=> res.write(': ping\n\n'), 15000);
  const p = providerMap['mock'];
  const stream = await p.chat({ messages:[], model:'mock' });
  let assistantText = '';
  try{
    for await (const chunk of stream){
      if(chunk.delta){
        assistantText += chunk.delta;
        res.write(`data: ${JSON.stringify({ delta: chunk.delta })}\n\n`);
      }
    }
    await Message.create({ sessionId, role:'assistant', text: assistantText });
    clearInterval(ping);
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  }catch(e){
    console.error(e);
    clearInterval(ping);
    res.write(`data: ${JSON.stringify({ error: e.message })}\n\n`);
    res.end();
  }
}

module.exports = { createSession, streamSSE };
