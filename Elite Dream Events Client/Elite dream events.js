// Portfolio data (just add new venues here!)
const portfolioData = [
    { id: 1, title: 'Taj Palace', image: 'assests/image4.jpeg', page: 'Taj Palace.html' },
    { id: 2, title: 'Taj Marquee', image: 'assests/image14.jpg', page: 'Taj Marquee.html' },
    { id: 3, title: 'Al-Fazal Marquee', image: 'assests/image15.jfif', page: 'Al-Fazal.html' },
    { id: 4, title: 'Al-Hasan Marquee', image: 'assests/al hasan pic.jfif', page: 'Al-Hasan.html' },
    { id: 5, title: 'Deewan e Saeed Gold Marquee', image: 'assests/Deewan e saeed.jfif',page: 'Deewan e Saeed Gold Marquee.html'},
    { id: 6, title: 'Deewan e Saeed', image: 'assests/Deewan e saeed.jfif', page: 'Deewan e Saeed.html'},
    { id: 7, title: 'Al-Hasan Marquee', image: 'assests/al hasan pic.jfif', page: 'Al-Hasan.html' }
];

// Skills data (unchanged)
const skillsData = [ /* same as before */ ];

// --- Carousel ---
let currentIndex = 0;
const carousel = document.getElementById('carousel');
const indicatorsContainer = document.getElementById('indicators');

// Create a carousel item dynamically
function createCarouselItem(data, index) {
    const item = document.createElement('div');
    item.className = 'carousel-item';
    item.dataset.index = index;

    item.innerHTML = `
        <div class="card">
            <div class="card-number">0${data.id}</div>
            <div class="card-image">
                <img src="${data.image}" alt="${data.title}">
            </div>
            <h3 class="card-title">${data.title}</h3>
            <button class="card-cta" onclick="window.location.href='${data.page}'">Explore</button>
        </div>
    `;
    return item;
}

// Initialize the carousel dynamically
function initCarousel() {
    carousel.innerHTML = '';
    indicatorsContainer.innerHTML = '';

    portfolioData.forEach((data, index) => {
        // Create slide
        const item = createCarouselItem(data, index);
        carousel.appendChild(item);

        // Create indicator
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (index === 0) indicator.classList.add('active');
        indicator.dataset.index = index;
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });

    updateCarousel();
}

function updateCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    const totalItems = items.length;
    const isMobile = window.innerWidth <= 768;

    items.forEach((item, index) => {
        let offset = index - currentIndex;
        if (offset > totalItems / 2) offset -= totalItems;
        if (offset < -totalItems / 2) offset += totalItems;

        const absOffset = Math.abs(offset);
        const sign = offset < 0 ? -1 : 1;

        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)';

        let spacing1 = isMobile ? 280 : 400;
        let spacing2 = isMobile ? 420 : 600;
        let spacing3 = isMobile ? 550 : 750;

        if (absOffset === 0) {
            item.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
            item.style.opacity = '1';
            item.style.zIndex = '10';
        } else if (absOffset === 1) {
            item.style.transform = `translate(-50%, -50%) translateX(${sign * spacing1}px) translateZ(-200px) rotateY(${-sign * 30}deg) scale(0.85)`;
            item.style.opacity = '0.8';
            item.style.zIndex = '5';
        } else if (absOffset === 2) {
            item.style.transform = `translate(-50%, -50%) translateX(${sign * spacing2}px) translateZ(-350px) rotateY(${-sign * 40}deg) scale(0.7)`;
            item.style.opacity = '0.5';
            item.style.zIndex = '3';
        } else if (absOffset === 3) {
            item.style.transform = `translate(-50%, -50%) translateX(${sign * spacing3}px) translateZ(-450px) rotateY(${-sign * 45}deg) scale(0.6)`;
            item.style.opacity = '0.3';
            item.style.zIndex = '2';
        } else {
            item.style.transform = 'translate(-50%, -50%) translateZ(-500px) scale(0.5)';
            item.style.opacity = '0';
            item.style.zIndex = '1';
        }
    });

    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentIndex);
    });
}

// Carousel controls
function nextSlide() {
    currentIndex = (currentIndex + 1) % portfolioData.length;
    updateCarousel();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + portfolioData.length) % portfolioData.length;
    updateCarousel();
}

function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
}

// Auto-slide every2 5s
setInterval(nextSlide, 5000);

// Keyboard navigation
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

// Window resize updates carousel
window.addEventListener('resize', () => setTimeout(updateCarousel, 250));

// --- Initialize everything ---
initCarousel();
// initSkillsGrid(); // Keep your skills grid function
// initParticles();  // Keep your particles function


// Skills grid
function initSkillsGrid() {
    const skillsGrid = document.getElementById('skillsGrid');
    const categoryTabs = document.querySelectorAll('.category-tab');

    function displaySkills(category = 'all') {
        skillsGrid.innerHTML = '';
        const filteredSkills = category === 'all' ? skillsData : skillsData.filter(s => s.category === category);

        filteredSkills.forEach((skill, index) => {
            const hexagon = document.createElement('div');
            hexagon.className = 'skill-hexagon';
            hexagon.style.animationDelay = `${index * 0.1}s`;
            hexagon.innerHTML = `
                <div class="hexagon-inner">
                    <div class="hexagon-content">
                        <div class="skill-icon-hex">${skill.icon}</div>
                        <div class="skill-name-hex">${skill.name}</div>
                        <div class="skill-level">
                            <div class="skill-level-fill" style="width: ${skill.level}%"></div>
                        </div>
                        <div class="skill-percentage-hex">${skill.level}%</div>
                    </div>
                </div>
            `;
            skillsGrid.appendChild(hexagon);
        });
    }

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            displaySkills(tab.dataset.category);
        });
    });

    displaySkills();
}

// Event listeners
document.getElementById('nextBtn').addEventListener('click', nextSlide);
document.getElementById('prevBtn').addEventListener('click', prevSlide);
setInterval(nextSlide, 5000);
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});
window.addEventListener('resize', () => setTimeout(updateCarousel, 250));

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 100);
});

// Smooth scroll for nav links
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Update active nav on scroll
function updateActiveNav() {
    const scrollPosition = window.scrollY + 100;
    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
            navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href').substring(1) === section.id));
        }
    });
}
window.addEventListener('scroll', updateActiveNav);

// Animated counters
function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = target / (2000 / 16);
    const interval = setInterval(() => {
        current += step;
        if (current >= target) {
            el.textContent = target;
            clearInterval(interval);
        } else el.textContent = Math.floor(current);
    }, 16);
}
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-number').forEach(num => {
                if (!num.classList.contains('animated')) {
                    num.classList.add('animated');
                    animateCounter(num);
                }
            });
        }
    });
}, { threshold: 0.5, rootMargin: '0px 0px -100px 0px' });

/* --------------- EVENTS DATA --------------- */
const events = [
    { name: "Wedding Ceremony", date: "2025-12-29", venue:"Taj Palace" },
    { name: "Corporate Meetup", date: "2025-12-27", venue:"Taj Marquee" },
    { name: "Music Night", date: "2026-01-02", venue:"Al-Fazal Marquee" }
];

/* --------------- ANNOUNCEMENTS --------------- */
const announcements = [
    { text: "Wedding Ceremony – 20 Jan 2025 – Taj Palace", type: "event" },
    { text: "Corporate Meetup – 5 Feb 2025 – Taj Marquee", type: "event" },
    { text: "🎟️ Book Now & Get Special Decoration Offer!", type: "offer" },
    { text: "⚠️ Limited Dates Available for February", type: "alert" }
];
const track = document.getElementById("announcementTrack");
function loadAnnouncements(){
    announcements.forEach(item=>{
        const div = document.createElement("div");
        div.className = "announcement-item";
        div.innerHTML = `<span>🔔</span>${item.text}`;
        track.appendChild(div);
    });
    announcements.forEach(item=>{
        const div = document.createElement("div");
        div.className = "announcement-item";
        div.innerHTML = `<span>🔔</span>${item.text}`;
        track.appendChild(div);
    });
}
loadAnnouncements();

/* --------------- UPCOMING EVENTS --------------- */
const upcomingTrack = document.getElementById("upcomingTrack");

function loadUpcomingEvents(){
    const now = new Date().getTime();
    const futureEvents = events
        .filter(e => new Date(e.date).getTime() > now)
        .sort((a,b) => new Date(a.date) - new Date(b.date));
    
    futureEvents.forEach(e => {
        const div = document.createElement("div");
        div.className = "upcoming-item";
        div.innerHTML = `<strong>${e.name}</strong><br>${e.date} @ ${e.venue}`;
        upcomingTrack.appendChild(div);
    });
    futureEvents.forEach(e => {
        const div = document.createElement("div");
        div.className = "upcoming-item";
        div.innerHTML = `<strong>${e.name}</strong><br>${e.date} @ ${e.venue}`;
        upcomingTrack.appendChild(div);
    });
}
loadUpcomingEvents();

/* --------------- CALENDAR --------------- */
let currentDate = new Date();
const monthYear = document.getElementById("monthYear");
const calendarDates = document.getElementById("calendarDates");

function renderCalendar(){
    calendarDates.innerHTML = "";
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    monthYear.innerText = currentDate.toLocaleString("default",{month:"long",year:"numeric"});
    const firstDay = new Date(year,month,1).getDay();
    const daysInMonth = new Date(year,month+1,0).getDate();

    for(let i=0;i<firstDay;i++){ calendarDates.innerHTML += `<div></div>`; }

    for(let day=1;day<=daysInMonth;day++){
        const fullDate = new Date(year,month,day);
        const dateStr = fullDate.toISOString().split("T")[0];
        let className = "date";
        let tooltip = "";
        
        if(dateStr === new Date().toISOString().split("T")[0]) className += " today";

        events.forEach(e => { 
            if(e.date === dateStr){
                className += " event-date"; 
                tooltip = `${e.name} @ ${e.venue}`;
            }
        });

        calendarDates.innerHTML += `<div class="${className}" ${tooltip ? `data-details="${tooltip}"` : ''}>${day}</div>`;
    }
}
document.getElementById("prevMonth").onclick = ()=>{ currentDate.setMonth(currentDate.getMonth()-1); renderCalendar(); };
document.getElementById("nextMonth").onclick = ()=>{ currentDate.setMonth(currentDate.getMonth()+1); renderCalendar(); };
renderCalendar();

/* --------------- COUNTDOWN --------------- */
function updateCountdown(){
    const now = new Date().getTime();
    const upcoming = events
        .map(e => ({...e, time:new Date(e.date).getTime()}))
        .filter(e => e.time > now)
        .sort((a,b)=>a.time-b.time)[0];
    if(!upcoming){
        document.getElementById("countdown").innerText = "No upcoming events";
        return;
    }
    document.getElementById("eventName").innerText = upcoming.name + " @ " + upcoming.venue;
    const distance = upcoming.time - now;
    const days = Math.floor(distance/(1000*60*60*24));
    const hours = Math.floor((distance/(1000*60*60))%24);
    const minutes = Math.floor((distance/(1000*60))%60);
    const seconds = Math.floor((distance/1000)%60);
    document.getElementById("countdown").innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown,1000);
updateCountdown();

// Contact form

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            observer.observe(statsSection);
        }

        // Form submission
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Show success message
            alert(`Thank you ${data.name}! Your message has been transmitted successfully. We'll respond within 24 hours.`);
            
            // Reset form
            contactForm.reset();
        });


// Loading screen
window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hidden'), 1500);
});

// Parallax hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    if (parallax) parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
});

// Initialize
initCarousel();
initSkillsGrid();
initParticles();
