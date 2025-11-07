const mongoose = require('mongoose');
const Session = require('./models/session.model');
const Message = require('./models/message.model');
require('dotenv').config();
const connectDB = require('./config/db').connectDB;

module.exports = async function seed(){
  await connectDB();
  const s = await Session.create({ title:'Demo session', provider:'mock' });
  await Message.create({ sessionId: s._id, role:'system', text:'You are a helpful assistant.' });
  console.log('seeded session id', s._id.toString());
  process.exit(0);
};

if(require.main === module){ module.exports(); }
