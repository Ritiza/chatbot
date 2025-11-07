const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const MessageSchema = new Schema({
  sessionId: { type: Schema.Types.ObjectId, ref: 'Session', required: true },
  role: { type: String, enum: ['user','assistant','system','tool'], required: true },
  text: { type: String, required: true },
  meta: { type: Schema.Types.Mixed }
}, { timestamps: true });
module.exports = mongoose.model('Message', MessageSchema);
