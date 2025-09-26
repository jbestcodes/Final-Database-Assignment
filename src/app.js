// Express app entry point
const express = require('express');
const mongoose = require('mongoose');
const studentsRouter = require('./routes/students');
const coursesRouter = require('./routes/courses');

const app = express();
app.use(express.json());

// Routers
app.use('/api/students', studentsRouter);
app.use('/api/courses', coursesRouter);

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/crud_assignment', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
