const express = require('express');
const cors = require('cors');
const config = require('./config/config');
const { errorHandler, notFound } = require('./middlewares/error.middleware');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const instituteRoutes = require('./routes/institute.routes');
const departmentRoutes = require('./routes/department.routes');
const eventRoutes = require('./routes/event.routes');
const groupRoutes = require('./routes/group.routes');
const participantRoutes = require('./routes/participant.routes');
const eventWiseWinnerRoutes = require('./routes/eventWiseWinner.routes');

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/institutes', instituteRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/participants', participantRoutes);
app.use('/api/winners', eventWiseWinnerRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
