class VideoSlider {
    constructor() {
        this.currentIndex = 0;
        this.isPlaying = false; // start paused
        this.slides = [
            { url: 'assests/video11.mp4' },
            { url: 'assests/video13.mp4' },
            { url: 'assests/video14.mp4' },
            { url: 'assests/video17.mp4' },
            { url: 'assests/video18.mp4' },
            { url: 'assests/video16.mp4' }
        ];

        this.video = document.getElementById('mainVideo');
        this.init();
    }

    init() {
        this.attachEvents();
        this.loadSlide(this.currentIndex);

        // 🔹 register scroll observer
        this.setupScrollAudioControl();

        // autoplay muted
        this.video.muted = true;
        this.video.play().catch(() => {});
    }

    // ✅ DEFINE IT HERE (not inside init)
    setupScrollAudioControl() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    // out of view → stop sound
                    this.video.muted = true;
                    this.video.pause();
                    this.isPlaying = false;
                }
            });
        }, {
            threshold: 0.4
        });

        observer.observe(this.video);
    }

    attachEvents() {
        document.getElementById('nextArrow').addEventListener('click', () => this.next());
        document.getElementById('prevArrow').addEventListener('click', () => this.prev());
        document.getElementById('playPauseBtn').addEventListener('click', () => this.toggle());

        this.video.addEventListener('ended', () => {
            if (this.isPlaying) this.next();
        });
    }

    loadSlide(index) {
        const slide = this.slides[index];
        this.video.src = slide.url;
        this.video.currentTime = 0;

        document.getElementById('slideTitle').textContent = slide.title || '';
        document.getElementById('slideDescription').textContent = slide.description || '';

        if (this.isPlaying) {
            this.video.play().catch(err => console.log(err));
        }
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.loadSlide(this.currentIndex);
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.loadSlide(this.currentIndex);
    }

    toggle() {
        this.isPlaying = !this.isPlaying;
        if (this.isPlaying) {
            this.video.muted = false;
            this.video.volume = 1;
            this.video.play().catch(err => console.log(err));
        } else {
            this.video.pause();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new VideoSlider();
});


// Navigation functionality
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Active navigation highlighting
    function updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavigation);

    // Services tab functionality
    const serviceTabs = document.querySelectorAll('.service-tab');
    const serviceContents = document.querySelectorAll('.service-content');

    serviceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetService = tab.getAttribute('data-service');
            
            // Remove active class from all tabs and contents
            serviceTabs.forEach(t => t.classList.remove('active'));
            serviceContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const targetContent = document.getElementById(targetService);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    //menu 
    
    const slider = document.getElementById("menuSlider");
    const leftArrow = document.querySelector(".arrow.left");
    const rightArrow = document.querySelector(".arrow.right");
    
    const slideAmount = 310; // card width + gap
    
    rightArrow.addEventListener("click", () => {
        slider.scrollLeft += slideAmount;
    });
    
    leftArrow.addEventListener("click", () => {
        slider.scrollLeft -= slideAmount;
    });
  

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize slider
    new VerticalCubeSlider();
});