
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "Light Mode";
}
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  });
}
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("floatingName").value;
    const email = document.getElementById("floatingEmail").value;
    const message = document.getElementById("floatingTextarea").value;

    const subject = encodeURIComponent(`Portfolio Contact From ${name}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);

    window.location.href = `mailto:seamushayden5@gmail.com?subject=${subject}&body=${body}`;
  });
}
const skillTabs = document.querySelectorAll(".skills-tab");
const skillPanels = document.querySelectorAll(".skills-panel");
skillTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const targetId = tab.getAttribute("data-target");
    skillTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    skillPanels.forEach(panel => {
      if (panel.id === targetId) {
        panel.classList.remove("d-none");
      } else {
        panel.classList.add("d-none");
      }
    });
  });
});
const interestCarousel = document.querySelector("#interestCarousel");
if (interestCarousel) {
  const carousel = new bootstrap.Carousel(interestCarousel, {
    interval: 4000,
    ride: "carousel",
    pause: "hover"
  });
}
