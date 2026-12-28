<<<<<<< HEAD
// 1. Typewriter Effect Logic
const textArray = [
  "Software Engineering Student.", 
  "Intelligent Systems Enthusiast.", 
  "Creative Problem Solver."
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeWriterElement = document.getElementById("typewriter-text");
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeWriter() {
  if (!typeWriterElement || reducedMotion) return;
  const currentText = textArray[textIndex];

  if (isDeleting) {
    typeWriterElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typeWriterElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
    typingSpeed = 500;
  }

  setTimeout(typeWriter, typingSpeed);
}

if (reducedMotion && typeWriterElement) {
  typeWriterElement.textContent = textArray[0];
} else {
  typeWriter();
}

// 2. Custom Cursor Logic
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');
const supportsCustomCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

if (supportsCustomCursor) {
  document.body.classList.add('custom-cursor');

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });
}

function animateCursor() {
  if (cursorOutline) {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`;
  }
  if (supportsCustomCursor) requestAnimationFrame(animateCursor);
}
if (supportsCustomCursor) animateCursor();

// Dynamic Mouse Target Hover Events
if (supportsCustomCursor) {
  document.addEventListener('mouseover', (e) => {
    if (!(e.target instanceof Element)) return;

    if (e.target.closest('.hover-target') || e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
      document.body.classList.add('hovered');
    } else {
      document.body.classList.remove('hovered');
    }
  });
}

// 3. Interactive Floating Particle Canvas
const canvas = document.getElementById('bgCanvas');
const ctx = canvas && canvas.getContext('2d');
if (canvas && ctx && !reducedMotion) {
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const mouse = {
        x: width / 2,
        y: height / 2,
        radius: 180
    };

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    const particles = [];
    const particleCount = 65;

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(255, 0, 127, ';
            this.alpha = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const angle = Math.atan2(dy, dx);
                const force = (mouse.radius - distance) / mouse.radius;
                this.x -= Math.cos(angle) * force * 3;
                this.y -= Math.sin(angle) * force * 3;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.alpha + ')';
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color + '1)';
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// 4. Smooth 3D Scroll Reveal Animation (Intersection Observer)
const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
};

const revealOptions = {
    threshold: 0.15
};

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(revealCallback, revealOptions);
    document.body.classList.add('js-reveal');

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
=======
// 1. Typewriter Effect Logic
const textArray = [
  "Software Engineering Student.", 
  "Intelligent Systems Enthusiast.", 
  "Creative Problem Solver."
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeWriterElement = document.getElementById("typewriter-text");
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeWriter() {
  if (!typeWriterElement || reducedMotion) return;
  const currentText = textArray[textIndex];

  if (isDeleting) {
    typeWriterElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typeWriterElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
    typingSpeed = 500;
  }

  setTimeout(typeWriter, typingSpeed);
}

if (reducedMotion && typeWriterElement) {
  typeWriterElement.textContent = textArray[0];
} else {
  typeWriter();
}

// 2. Custom Cursor Logic
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');
const supportsCustomCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

if (supportsCustomCursor) {
  document.body.classList.add('custom-cursor');

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }
  });
}

function animateCursor() {
  if (cursorOutline) {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    cursorOutline.style.left = `${outlineX}px`;
    cursorOutline.style.top = `${outlineY}px`;
  }
  if (supportsCustomCursor) requestAnimationFrame(animateCursor);
}
if (supportsCustomCursor) animateCursor();

// Dynamic Mouse Target Hover Events
if (supportsCustomCursor) {
  document.addEventListener('mouseover', (e) => {
    if (!(e.target instanceof Element)) return;

    if (e.target.closest('.hover-target') || e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
      document.body.classList.add('hovered');
    } else {
      document.body.classList.remove('hovered');
    }
  });
}

// 3. Interactive Floating Particle Canvas
const canvas = document.getElementById('bgCanvas');
const ctx = canvas && canvas.getContext('2d');
if (canvas && ctx && !reducedMotion) {
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const mouse = {
        x: width / 2,
        y: height / 2,
        radius: 180
    };

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    const particles = [];
    const particleCount = 65;

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(255, 0, 127, ';
            this.alpha = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const angle = Math.atan2(dy, dx);
                const force = (mouse.radius - distance) / mouse.radius;
                this.x -= Math.cos(angle) * force * 3;
                this.y -= Math.sin(angle) * force * 3;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.alpha + ')';
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color + '1)';
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// 4. Smooth 3D Scroll Reveal Animation (Intersection Observer)
const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
};

const revealOptions = {
    threshold: 0.15
};

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(revealCallback, revealOptions);
    document.body.classList.add('js-reveal');

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
>>>>>>> eea08fde05336c6f4846ff163a90b4b6e7b652d0
}