require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB } = require('./config/db');
const chatRoutes = require('./routes/chat.routes');
const helperRoutes = require('./routes/helpers.routes');

const app = express();
app.use(morgan('dev'));
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));

connectDB();

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/chat', chatRoutes);
app.use('/api/chat', helperRoutes);

const port = process.env.PORT || 4000;
app.listen(port, ()=> console.log('API listening on', port));
