// ---------- Typing Effect ----------
document.addEventListener('DOMContentLoaded', function() {
    const typingText = document.getElementById('typing-text');
    const text = "Hi, I'm Amruta Patil 👋";
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }

    if (typingText) {
        typeWriter();
    }
});

// ---------- Smooth Scroll for Navigation ----------
document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = this.getAttribute("href");
        if (target && target !== "#") {
            document.querySelector(target).scrollIntoView({ behavior: "smooth" });
        }
    });
});

// ---------- Buttons on Home Section ----------
const viewWorkBtn = document.querySelector("button:nth-of-type(1)");
const connectBtn = document.querySelector("button:nth-of-type(2)");

if (viewWorkBtn) {
    viewWorkBtn.addEventListener("click", () => {
        document.querySelector(".projects").scrollIntoView({ behavior: "smooth" });
    });
}

if (connectBtn) {
    connectBtn.addEventListener("click", () => {
        document.querySelector(".contact").scrollIntoView({ behavior: "smooth" });
    });
}

// ---------- Active Navbar Highlight on Scroll ----------
const sections = document.querySelectorAll("#home, #about, #projects, #contact");
const navLinks = document.querySelectorAll("nav ul li a");

function updateActiveLink() {
    let currentSection = "";
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionBottom) {
            currentSection = section.getAttribute("id");
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        const href = link.getAttribute("href").slice(1); // Remove the # from href
        
        if (href === currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink(); // Call on page load

// ---------- Fade-in Animation on Scroll ----------
const revealElements = document.querySelectorAll(".project-card, .skills, .about");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
