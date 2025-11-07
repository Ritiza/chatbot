const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const SessionSchema = new Schema({
  title: { type: String, default: 'New session' },
  userId: { type: String },
  provider: { type: String, default: 'mock' },
  model: { type: String, default: 'mock-1' },
  systemPrompt: { type: String, default: '' },
  lastActive: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('Session', SessionSchema);
