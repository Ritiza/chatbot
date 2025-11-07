const mongoose = require('mongoose');
const connectDB = async ()=>{
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/nimbus_db';
  await mongoose.connect(uri, { });
  console.log('Mongo connected to', uri);
};
module.exports = { connectDB };
