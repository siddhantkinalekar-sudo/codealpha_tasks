// Smooth Scroll Implementation
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calculate the offset considering the fixed navbar height
                const navbarHeight = document.querySelector('.nav__header').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navLinks = document.getElementById('nav-links');
                const menuBtn = document.getElementById('menu-btn');
                if (navLinks.classList.contains('open')) {
                    navLinks.classList.remove('open');
                    menuBtn.innerHTML = '<span><i class="ri-menu-3-line"></i></span>';
                }
            }
        });
    });
    
    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinksActive = document.querySelectorAll('.nav__links a[href^="#"]');
    
    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinksActive.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Scroll event listener for active section highlighting
    window.addEventListener('scroll', highlightActiveSection);
    
    // Initial call to set active section on page load
    highlightActiveSection();
    
    // Mobile menu toggle
    const menuBtn = document.getElementById('menu-btn');
    const navLinksMenu = document.getElementById('nav-links');
    
    if (menuBtn && navLinksMenu) {
        menuBtn.addEventListener('click', function() {
            navLinksMenu.classList.toggle('open');
            
            if (navLinksMenu.classList.contains('open')) {
                this.innerHTML = '<span><i class="ri-close-line"></i></span>';
            } else {
                this.innerHTML = '<span><i class="ri-menu-3-line"></i></span>';
            }
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navLinksMenu && navLinksMenu.classList.contains('open')) {
            if (!e.target.closest('.nav__header') && !e.target.closest('.nav__links')) {
                navLinksMenu.classList.remove('open');
                menuBtn.innerHTML = '<span><i class="ri-menu-3-line"></i></span>';
            }
        }
    });
    
    // Scroll reveal animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections for scroll reveal
    document.querySelectorAll('.section__container').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Project Slideshow Functionality
    const slideshows = document.querySelectorAll('.project__slideshow');
    
    slideshows.forEach(slideshow => {
        const slides = slideshow.querySelectorAll('.slide');
        const prevBtn = slideshow.querySelector('.slide__prev');
        const nextBtn = slideshow.querySelector('.slide__next');
        let currentSlide = 0;
        
        // Show first slide initially
        if (slides.length > 0) {
            slides[0].classList.add('active');
        }
        
        // Function to show specific slide
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[index].classList.add('active');
        }
        
        // Next slide function
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        // Previous slide function
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }
        
        // Event listeners for buttons
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        // Auto-play slideshow (optional)
        let autoPlayInterval = setInterval(nextSlide, 5000);
        
        // Pause auto-play on hover
        slideshow.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        
        // Resume auto-play on mouse leave
        slideshow.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(nextSlide, 5000);
        });
    });
});
