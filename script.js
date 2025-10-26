// ====== PROJECT DATA ======
const projects = [
  {
    name: "Modenx",
    description: "A web and mobile app for retailer subscriptions with monthly and annual plans."
  },
  {
    name: "Portfolio Website",
    description: "My personal portfolio built with HTML, CSS, and JavaScript."
  },
  {
    name: "Selenium Test Framework",
    description: "Automation framework using Selenium WebDriver with TestNG and Java."
  }
];

// ====== LOAD PROJECTS ======
const projectList = document.getElementById("project-list");

projects.forEach(p => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.innerHTML = `
    <h3>${p.name}</h3>
    <p>${p.description}</p>
  `;
  projectList.appendChild(card);
});

// ====== DARK MODE TOGGLE ======
const toggleBtn = document.getElementById("toggle-mode");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// ====== FADE-IN ANIMATION ======
const sections = document.querySelectorAll("section");

function showSectionsOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showSectionsOnScroll);
showSectionsOnScroll(); // Show initial visible sections
