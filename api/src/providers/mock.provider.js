const Provider = require('./provider');

class MockProvider extends Provider{
  constructor(){ super(); }
  // chat returns an async iterator streaming chunks
  async chat({messages, model, temperature}){
    async function* gen(){
      const reply = 'This is a demo streamed reply from the MockProvider.\nIt is sent in small chunks to emulate streaming from an LLM.';
      const parts = reply.split(' ');
      for(let i=0;i<parts.length;i++){
        // simulate delay
        await new Promise(r=>setTimeout(r, 120));
        yield { delta: parts[i] + (i%7===6 ? '\n' : ' ') };
      }
      // final marker
      return { done: true };
    }
    return gen();
  }
  async summarize(){ return 'mock summary'; }
}
module.exports = MockProvider;
