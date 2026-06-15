// ==================== FORM SUBMISSION ==================== 
document.getElementById("heroForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    alert("✅ Thank you! We'll contact you soon with your personalized itinerary.");
    this.reset();
});

document.getElementById("finalForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("✅ Form submitted successfully! Our team will reach out to you within 24 hours.");
    this.reset();
});

// ==================== FAQ ACCORDION ==================== 
document.querySelectorAll(".faq-question").forEach(question => {
    question.addEventListener("click", function() {
        const faqItem = this.parentElement;
        
        // Close other open FAQ items
        document.querySelectorAll(".faq-item.active").forEach(item => {
            if (item !== faqItem) {
                item.classList.remove("active");
            }
        });
        
        // Toggle current FAQ item
        faqItem.classList.toggle("active");
    });
});

// ==================== SMOOTH SCROLL ==================== 
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// ==================== NAVIGATION ACTIVE STATE ==================== 
window.addEventListener("scroll", function() {
    let scrollPosition = window.scrollY;
    
    // Add scroll effect to ratings bar
    const ratingBar = document.querySelector(".rating-bar");
    if (ratingBar) {
        if (scrollPosition > 100) {
            ratingBar.style.position = "sticky";
        }
    }
});

// ==================== FORM INPUT VALIDATION ==================== 
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

document.querySelectorAll("input[type='email']").forEach(input => {
    input.addEventListener("blur", function() {
        if (this.value && !validateEmail(this.value)) {
            this.style.borderColor = "#ff6b6b";
        } else {
            this.style.borderColor = "#ddd";
        }
    });
});

// ==================== LAZY LOADING IMAGES ==================== 
if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add("loaded");
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll("img[data-src]").forEach(img => imageObserver.observe(img));
}

// ==================== ANIMATION ON SCROLL ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll(".explore-card, .itinerary-day, .testimonial-card, .extension-item").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
});

// ==================== BUTTON RIPPLE EFFECT ==================== 
document.querySelectorAll(".btn, .btn-submit").forEach(btn => {
    btn.addEventListener("click", function(e) {
        const ripple = document.createElement("span");
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = x + "px";
        ripple.style.top = y + "px";
        ripple.classList.add("ripple");
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ==================== COUNTER ANIMATION ==================== 
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ==================== DOCUMENT READY ==================== 
document.addEventListener("DOMContentLoaded", function() {
    console.log("✅ Page loaded successfully!");
    
    // Initialize tooltips or any other features
    // You can add more initialization code here
});
