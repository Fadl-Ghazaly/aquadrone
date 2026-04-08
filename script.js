document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Mobile Menu Toggle (Simple Alert for Demo, can be expanded to real menu)
    const mobileMenuBtn = document.querySelector(".mobile-menu-toggle");
    mobileMenuBtn.addEventListener("click", () => {
        // In a real app we would toggle a class on .nav-links
        // For this simple static page, let's just create a basic toggle logic
        const navLinks = document.querySelector(".nav-links");
        const navBtn = document.querySelector(".nav-btn");
        
        if (navLinks.style.display === "flex") {
            navLinks.style.display = "none";
            navBtn.style.display = "none";
        } else {
            navLinks.style.display = "flex";
            navLinks.style.flexDirection = "column";
            navLinks.style.position = "absolute";
            navLinks.style.top = "70px";
            navLinks.style.left = "0";
            navLinks.style.width = "100%";
            navLinks.style.background = "rgba(2, 5, 10, 0.95)";
            navLinks.style.padding = "2rem";
            navLinks.style.backdropFilter = "blur(10px)";
            navLinks.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
            
            navBtn.style.display = "flex";
            navBtn.style.marginTop = "1rem";
        }
    });

    // 3. Scroll Reveal Animation using IntersectionObserver
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve if you only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.fade-in-up, .fade-in-left, .fade-in-right'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
