// Image Slider
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
  index = (index + 1) % slides.length;
}
if (slides.length > 0) setInterval(showSlide, 4000);

// Contact Form Validation + Success Animation
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let msg = document.getElementById("formMsg");

  if (!name || !email || !message) {
    msg.textContent = "⚠️ Please fill out all fields.";
    msg.style.color = "red";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    msg.textContent = "⚠️ Please enter a valid email.";
    msg.style.color = "red";
  } else {
    msg.textContent = "✅ Message sent successfully!";
    msg.style.color = "green";

    // Add a little "success animation"
    msg.style.transition = "all 0.3s ease";
    msg.style.fontWeight = "bold";

    this.reset();
  }
});

// Lightbox functionality
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = item.src;
    captionText.textContent = item.alt;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close when clicking outside image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});





// Smooth Scroll for Navigation
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
