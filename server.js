const express = require('express');
const cors = require('cors');
const path = require('path');
const projectsRouter = require('./routes/projects');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// API Routes
app.use('/api', projectsRouter);

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`
    ⚓ Naseer Basha Portfolio Server
    ================================
    Server running at: http://localhost:${PORT}
    API available at: http://localhost:${PORT}/api
    
    Available endpoints:
    - GET  /api/projects     - List all projects
    - GET  /api/projects/:id - Get project by ID
    - POST /api/contact      - Submit contact form
    `);
});
