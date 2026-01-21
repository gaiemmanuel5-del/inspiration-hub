// ===== QUOTES =====
const quotes = [
  { text: "Focus on improving not proving", author: "Emmanuel Peter" },
  { text: "If God is for us who can be against us", author: "Emmanuel Peter" },
  { text: "Never lose hope when you think it's over", author: "Emmanuel Peter" },
  { text: "God will make a way for you (Isiah 34:19)", author: "Emmanuel Peter" },
  { text: "You learn a lot by being silent", author: "Emmanuel Peter" },
  { text: "Distraction is the enemy of vision", author: "Emmanuel Peter" },
  { text: "The quiet life the better life", author: "Emmanuel Peter" },
  { text: "No regret just lessons", author: "Emmanuel Peter" },
  { text: "No regret just lesson", author: "Emmanuel Peter" },
  { text: "Manifest your dreams", author: "Emmanuel Peter" },
  { text: "You have to believe in yourself when no one else does.", author: "Serena Williams" },
  { text: "When you have a dream, you’ve got to grab it and never let go.", author: "Carol Burnett" },
  { text: "Spread love everywhere you go. Let no one ever come without leaving happier.", author: "Mother Teresa" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "The biggest adventure you can take is to live the life of your dreams.", author: "Oprah Winfrey" },
  { text: "The only thing we have to fear is fear itself.", author: "Franklin D. Roosevelt" },
  { text: "Some people want it to happen, some wish it would happen, others make it happen.", author: "Michael Jordan" }
];

// ===== LIFE LESSONS =====
const lessons = [
  "Consistency matters more than talent.",
  "Your habits shape your future.",
  "Learn to be patient with progress.",
  "What you do daily defines who you become.",
  "Comfort kills growth."
];

// ===== RANDOM DARK COLORS =====
const colors = ["#0f0f0f","#111111","#222222","#2a2a2a","#3d3d3d","#444444","#555555","#333333"];

// ===== HTML ELEMENTS =====
const contentText = document.getElementById("content");
const authorText = document.getElementById("author");
const btn = document.getElementById("btn");
const quotesTab = document.getElementById("quotesTab");
const lessonsTab = document.getElementById("lessonsTab");

// ===== STATE =====
let currentMode = "quotes";

// ===== EVENT LISTENERS =====
btn.addEventListener("click", showContent);

quotesTab.addEventListener("click", () => {
  currentMode = "quotes";
  updateTabs();
  showContent();
});

lessonsTab.addEventListener("click", () => {
  currentMode = "lessons";
  updateTabs();
  showContent();
});

// ===== FUNCTIONS =====
function updateTabs() {
  quotesTab.classList.remove("active");
  lessonsTab.classList.remove("active");
  if(currentMode==="quotes") quotesTab.classList.add("active");
  else lessonsTab.classList.add("active");
}

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

function showContent() {
  // fade out
  contentText.classList.add("fade-out");
  authorText.classList.add("fade-out");

  setTimeout(() => {
    // change content
    if(currentMode==="quotes") {
      const random = Math.floor(Math.random()*quotes.length);
      contentText.innerText = `"${quotes[random].text}"`;
      authorText.innerText = `— ${quotes[random].author}`;
    } else {
      const random = Math.floor(Math.random()*lessons.length);
      contentText.innerText = lessons[random];
      authorText.innerText = "";
    }

    // fade in + bounce + glow
    contentText.classList.remove("fade-out");
    authorText.classList.remove("fade-out");
    contentText.classList.add("bounce","glow");
    authorText.classList.add("bounce","glow");

    setTimeout(() => {
      contentText.classList.remove("bounce");
      authorText.classList.remove("bounce");
    }, 500);

    // random dark background gradient
    document.body.style.background = `linear-gradient(135deg, ${getRandomColor()}, ${getRandomColor()}, ${getRandomColor()})`;

  }, 250);
}

// ===== PARTICLE EFFECT =====
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particlesArray = [];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.6 + 0.2;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for(let i=0; i<120; i++) particlesArray.push(new Particle());
}
initParticles();

function animateParticles() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});
