/**
 * Three.js Setup - 3D Compass Animation
 */

(function () {
    const container = document.getElementById('compass3d');
    if (!container || typeof THREE === 'undefined') return;

    let scene, camera, renderer, compass;
    const particles = [];

    function init() {
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        camera.position.z = 5;

        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        // Create compass base
        const compassGeo = new THREE.TorusGeometry(1.5, 0.1, 16, 100);
        const compassMat = new THREE.MeshBasicMaterial({ color: 0x64ffda });
        compass = new THREE.Mesh(compassGeo, compassMat);
        scene.add(compass);

        // Inner ring
        const innerGeo = new THREE.TorusGeometry(1.2, 0.05, 16, 100);
        const innerMat = new THREE.MeshBasicMaterial({ color: 0xffd700 });
        const inner = new THREE.Mesh(innerGeo, innerMat);
        scene.add(inner);

        // Compass needle
        const needleGeo = new THREE.ConeGeometry(0.15, 1.5, 4);
        const needleMat = new THREE.MeshBasicMaterial({ color: 0xff6b6b });
        const needle = new THREE.Mesh(needleGeo, needleMat);
        needle.position.y = 0.4;
        compass.add(needle);

        // South needle
        const needle2Geo = new THREE.ConeGeometry(0.15, 1.5, 4);
        const needle2Mat = new THREE.MeshBasicMaterial({ color: 0xe6f1ff });
        const needle2 = new THREE.Mesh(needle2Geo, needle2Mat);
        needle2.position.y = -0.4;
        needle2.rotation.z = Math.PI;
        compass.add(needle2);

        // Add floating particles (bubbles)
        for (let i = 0; i < 30; i++) {
            const pGeo = new THREE.SphereGeometry(0.03 + Math.random() * 0.05, 8, 8);
            const pMat = new THREE.MeshBasicMaterial({
                color: Math.random() > 0.5 ? 0x64ffda : 0xffd700,
                transparent: true,
                opacity: 0.6
            });
            const p = new THREE.Mesh(pGeo, pMat);
            p.position.set(
                (Math.random() - 0.5) * 6,
                (Math.random() - 0.5) * 6,
                (Math.random() - 0.5) * 3
            );
            p.userData = { speed: 0.005 + Math.random() * 0.01, offset: Math.random() * Math.PI * 2 };
            particles.push(p);
            scene.add(p);
        }

        animate();
        window.addEventListener('resize', onResize);
    }

    function animate() {
        requestAnimationFrame(animate);
        compass.rotation.z += 0.005;
        compass.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;

        particles.forEach(p => {
            p.position.y += p.userData.speed;
            p.position.x += Math.sin(Date.now() * 0.001 + p.userData.offset) * 0.002;
            if (p.position.y > 3) p.position.y = -3;
        });

        renderer.render(scene, camera);
    }

    function onResize() {
        if (!container.clientWidth) return;
        camera.aspect = 1;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    }

    init();
})();

// Background canvas animation
(function () {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = [];
        const count = Math.floor((canvas.width * canvas.height) / 15000);
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(100, 255, 218, ${p.opacity})`;
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        });
        requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();
    window.addEventListener('resize', () => { resize(); createParticles(); });
})();
