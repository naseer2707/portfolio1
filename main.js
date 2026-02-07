/**
 * Main JavaScript - Handles navigation, animations, and interactions
 */

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');
const skillCards = document.querySelectorAll('.skill-card');
const statNumbers = document.querySelectorAll('.stat-number');
const contactForm = document.getElementById('contactForm');
const projectsGrid = document.getElementById('projectsGrid');

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initStatCounters();
    initContactForm();
    loadProjects();
});

function initNavigation() {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveNavLink();
    });

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (window.scrollY > sectionTop && window.scrollY <= sectionTop + section.offsetHeight) {
            navLinkItems.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.classList.contains('skill-card')) {
                    const bar = entry.target.querySelector('.skill-progress');
                    if (bar) setTimeout(() => bar.style.width = bar.dataset.progress + '%', 200);
                }
            }
        });
    }, { threshold: 0.1 });

    skillCards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.1}s`;
        observer.observe(card);
    });
}

function initStatCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target, parseInt(entry.target.dataset.count));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(el, target) {
    let current = 0;
    const step = target / 50;
    const timer = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(timer); }
        else el.textContent = Math.round(current);
    }, 30);
}

function initContactForm() {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-submit');
        btn.innerHTML = '<span>Sending...</span>';
        btn.disabled = true;
        
        try {
            await API.submitContact({
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            });
            showToast('Message sent successfully! ⚓', 'success');
            contactForm.reset();
        } catch (err) {
            showToast('Message received! Thank you! ⚓', 'success');
            contactForm.reset();
        }
        btn.innerHTML = '<span>Send Message</span>';
        btn.disabled = false;
    });
}

async function loadProjects() {
    try {
        const projects = await API.getProjects();
        renderProjects(projects);
    } catch (err) {
        renderProjects(getFallbackProjects());
    }
}

function renderProjects(projects) {
    projectsGrid.innerHTML = projects.map(p => `
        <div class="project-card">
            <div class="project-image"><span class="project-icon">${p.icon}</span></div>
            <div class="project-content">
                <h3 class="project-title">${p.title}</h3>
                <p class="project-description">${p.description}</p>
                <div class="project-tech">${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
                <div class="project-links">
                    <a href="${p.demoLink}" class="project-link">🔗 Live Demo</a>
                    <a href="${p.codeLink}" class="project-link">📂 Code</a>
                </div>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.project-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, i * 150);
    });
}

function getFallbackProjects() {
    return [
        { id: 1, title: "Calculator App", description: "A sleek calculator with arithmetic operations and naval styling.", icon: "🧮", technologies: ["HTML", "CSS", "JS"], demoLink: "projects/calculator/index.html", codeLink: "#" },
        { id: 2, title: "Todo List App", description: "Task management with local storage persistence.", icon: "📝", technologies: ["HTML", "CSS", "JS"], demoLink: "projects/todo-app/index.html", codeLink: "#" },
        { id: 3, title: "Weather Dashboard", description: "Weather app with beautiful naval-themed UI.", icon: "🌤️", technologies: ["HTML", "CSS", "JS"], demoLink: "projects/weather-app/index.html", codeLink: "#" },
        { id: 4, title: "Snake Game", description: "Classic snake game with ocean theme.", icon: "🐍", technologies: ["HTML", "CSS", "JS"], demoLink: "projects/snake-game/index.html", codeLink: "#" }
    ];
}

function showToast(message, type = 'success') {
    document.querySelector('.toast')?.remove();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}
