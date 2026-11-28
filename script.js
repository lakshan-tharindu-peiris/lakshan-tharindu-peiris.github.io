                                                  // TYPEWRITER EFFECT LOGIC LINK 
                                                  
const textArray = [
  "Software Engineering Student.", 
  "Intelligent Systems Enthusiast.", 
  "Creative Problem Solver."
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeWriterElement = document.getElementById("typewriter-text");

function typeWriter() {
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
typeWriter();

                                                      // 2. CUSTOM CURSOR LOGIC

const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

function animateCursor() {
  outlineX += (mouseX - outlineX) * 0.15;
  outlineY += (mouseY - outlineY) * 0.15;

  cursorOutline.style.left = `${outlineX}px`;
  cursorOutline.style.top = `${outlineY}px`;

  requestAnimationFrame(animateCursor);
}
animateCursor();

const hoverTargets = document.querySelectorAll('.hover-target');
hoverTargets.forEach(target => {
  target.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
  target.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
});
