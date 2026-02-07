const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Load projects data
const projectsPath = path.join(__dirname, '../data/projects.json');
let projects = [];

try {
    projects = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));
} catch (err) {
    console.log('Projects file not found, using default data');
}

// GET all projects
router.get('/projects', (req, res) => {
    res.json(projects);
});

// GET project by ID
router.get('/projects/:id', (req, res) => {
    const project = projects.find(p => p.id === parseInt(req.params.id));
    if (!project) {
        return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
});

// POST contact form
router.post('/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // In production, you would save to database or send email
    console.log('📬 New contact message:');
    console.log(`   From: ${name} <${email}>`);
    console.log(`   Message: ${message}`);

    res.json({
        success: true,
        message: 'Thank you for your message! I will get back to you soon.'
    });
});

module.exports = router;
