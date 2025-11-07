const Session = require('../models/session.model');
const Message = require('../models/message.model');
const MockProvider = require('../providers/mock.provider');
const { v4: uuidv4 } = require('uuid');

const providerMap = {
  mock: new MockProvider()
};

// POST /api/chat/stream
async function postChatStream(req, res){
  try{
    const { sessionId, input, provider='mock', model } = req.body;
    if(!sessionId) return res.status(400).json({error:'sessionId required'});
    // persist user message
    await Message.create({ sessionId, role:'user', text: input });
    // load session for system prompts (optional)
    const session = await Session.findById(sessionId);
    const messages = []; // load last N messages if needed
    // SSE setup
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive'
    });
    res.flushHeaders && res.flushHeaders();
    // heartbeat
    const ping = setInterval(()=>{
      res.write(': ping\n\n');
    }, 15000);
    const p = providerMap[provider] || providerMap['mock'];
    const stream = await p.chat({ messages, model });
    let assistantText = '';
    for await (const chunk of stream){
      if(chunk.delta){
        assistantText += chunk.delta;
        res.write(`data: ${JSON.stringify({ delta: chunk.delta })}\n\n`);
      }
    }
    // persist assistant message
    await Message.create({ sessionId, role:'assistant', text: assistantText });
    clearInterval(ping);
    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  }catch(err){
    console.error(err);
    try{ res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`); res.end(); }catch(e){};
  }
}

module.exports = { postChatStream };
