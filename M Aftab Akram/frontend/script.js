/* 
    Muhammad Aftab Akram - Portfolio Scripts
*/

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Preloader ---
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        // Initialize AOS after preloader
        AOS.init({
            once: true,
            offset: 50,
            duration: 800,
            easing: 'ease-in-out'
        });
    }, 2500);

    // --- 2. Custom Bubble Cursor ---
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    
    // Check if device supports hover (not a touch device)
    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            // Add slight delay to outline
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 150, fill: "forwards" });
        });

        // Click bubble effect
        window.addEventListener('click', (e) => {
            const bubble = document.createElement('div');
            bubble.classList.add('cursor-bubble');
            bubble.style.left = `${e.clientX}px`;
            bubble.style.top = `${e.clientY}px`;
            
            // Randomize colors between theme colors
            const colors = ['#D4AF37', '#16A34A', '#F97316'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            
            bubble.style.border = `2px solid ${randomColor}`;
            bubble.style.width = '40px';
            bubble.style.height = '40px';
            
            document.body.appendChild(bubble);
            
            setTimeout(() => {
                bubble.remove();
            }, 800);
        });

        // Hover effects on clickable elements
        const clickables = document.querySelectorAll('a, button, input, textarea, .glass-card');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    } else {
        // Hide custom cursor on mobile/touch devices
        cursorDot.style.display = 'none';
        cursorOutline.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    // --- 3. Dark/Light Theme Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check local storage for theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    }
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.classList.remove('bi-sun-fill');
            themeIcon.classList.add('bi-moon-stars-fill');
        } else {
            themeIcon.classList.remove('bi-moon-stars-fill');
            themeIcon.classList.add('bi-sun-fill');
        }
    }

    // --- 4. Typed.js ---
    if (document.querySelector('.typed-text')) {
        new Typed('.typed-text', {
            strings: [
                'MERN Stack Developer.', 
                'Graphic Designer.', 
                'UI/UX Enthusiast.', 
                'YouTube Automation Expert.'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });
    }

    // --- 5. Scroll Progress Bar & Navbar Sticky Background ---
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scroll = `${totalScroll / windowHeight * 100}%`;
        
        scrollProgress.style.width = scroll;

        if (totalScroll > 50) {
            header.style.background = 'linear-gradient(135deg, rgba(249, 115, 22, 1), rgba(212, 175, 55, 1))';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.background = 'linear-gradient(135deg, rgba(249, 115, 22, 0.9), rgba(212, 175, 55, 0.9))';
            header.style.boxShadow = 'none';
        }
    });

    // --- 6. Ripple Effect for Buttons ---
    const rippleButtons = document.querySelectorAll('.btn-ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripples = document.createElement('span');
            ripples.style.left = `${x}px`;
            ripples.style.top = `${y}px`;
            ripples.classList.add('ripple');
            
            this.appendChild(ripples);
            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // --- 7. Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                let count = 0;
                const updateCount = () => {
                    const inc = target / 20; // adjust speed
                    if (count < target) {
                        count += inc;
                        entry.target.innerText = Math.ceil(count);
                        setTimeout(updateCount, 50);
                    } else {
                        entry.target.innerText = target + '+';
                    }
                };
                updateCount();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));

    // --- 8. Progress Bar Animation on Scroll ---
    const progressBars = document.querySelectorAll('.progress-animated');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => progressObserver.observe(bar));

    // --- 9. Swiper for Reviews ---
    if (document.querySelector('.reviewsSwiper')) {
        new Swiper(".reviewsSwiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 2,
                },
            },
        });
    }

    // --- 10. Particles.js ---
    if (document.getElementById('particles-js')) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": ["#D4AF37", "#16A34A", "#F97316"] },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true },
                "size": { "value": 3, "random": true },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#D4AF37",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": { "enable": true, "speed": 2, "direction": "none", "random": true, "out_mode": "out" }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }

    // --- 11. GitHub REST API for Projects ---
    const username = 'Aftab272'; // GitHub username
    const projectsContainer = document.getElementById('projects-container');
    const projectsLoader = document.getElementById('projects-loader');
    const searchInput = document.getElementById('projectSearch');
    let allProjects = [];

    async function fetchGitHubProjects() {
        try {
            const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
            if (!response.ok) throw new Error('Network response was not ok');
            const repos = await response.json();
            
            // Filter out forks and profile README, only keep repos with description
            allProjects = repos.filter(repo => !repo.fork && repo.name !== username);
            
            projectsLoader.style.display = 'none';
            displayProjects(allProjects.slice(0, 6)); // Display first 6
            
            // Setup Search
            searchInput.addEventListener('input', (e) => {
                const term = e.target.value.toLowerCase();
                const filtered = allProjects.filter(p => 
                    p.name.toLowerCase().includes(term) || 
                    (p.description && p.description.toLowerCase().includes(term))
                );
                displayProjects(filtered.slice(0, 6)); // Display max 6 for layout
            });

        } catch (error) {
            console.error('Error fetching projects:', error);
            projectsLoader.innerHTML = '<p class="text-danger">Failed to load projects. Please check console.</p>';
        }
    }

    function displayProjects(projects) {
        projectsContainer.innerHTML = '';
        
        if (projects.length === 0) {
            projectsContainer.innerHTML = '<div class="col-12 text-center text-muted-custom py-4">No projects found matching your search.</div>';
            return;
        }

        projects.forEach((repo, index) => {
            const delay = index * 100;
            
            // Format Date
            const date = new Date(repo.updated_at).toLocaleDateString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric'
            });

            // Fallback Image
            const bgPattern = `https://picsum.photos/seed/${repo.name}/600/400`;

            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', delay);
            
            card.innerHTML = `
                <div class="glass-card rounded-4 h-100 border-hover overflow-hidden d-flex flex-column" data-tilt data-tilt-max="5" data-tilt-speed="400" data-tilt-glare="true" data-tilt-max-glare="0.2">
                    <div class="position-relative" style="height: 200px; overflow: hidden;">
                        <img src="${bgPattern}" alt="${repo.name}" class="w-100 h-100 object-fit-cover" loading="lazy" style="filter: brightness(0.8);">
                        <div class="position-absolute top-0 end-0 p-3 d-flex gap-2">
                            ${repo.language ? `<span class="badge bg-glass text-white border border-light rounded-pill"><i class="bi bi-circle-fill small text-primary-gold me-1"></i>${repo.language}</span>` : ''}
                        </div>
                    </div>
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <h4 class="text-heading fw-bold mb-0 text-truncate" title="${repo.name}">${repo.name.replace(/-/g, ' ')}</h4>
                        </div>
                        <p class="text-muted-custom small mb-3 flex-grow-1">${repo.description ? repo.description.substring(0, 100) + '...' : 'A professional project built by Muhammad Aftab Akram focusing on modern web development.'}</p>
                        
                        <div class="d-flex justify-content-between align-items-center mb-4 text-muted-custom small">
                            <span><i class="bi bi-star-fill text-warning me-1"></i>${repo.stargazers_count}</span>
                            <span><i class="bi bi-diagram-2 text-primary-green me-1"></i>${repo.forks_count}</span>
                            <span><i class="bi bi-calendar3 me-1"></i>${date}</span>
                        </div>
                        
                        <div class="d-flex gap-2 mt-auto">
                            <a href="${repo.html_url}" target="_blank" class="btn btn-outline-gold rounded-pill btn-sm flex-grow-1 fw-medium"><i class="bi bi-github me-1"></i>Code</a>
                            ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="btn btn-primary-gold rounded-pill btn-sm flex-grow-1 fw-medium"><i class="bi bi-box-arrow-up-right me-1"></i>Live</a>` : ''}
                        </div>
                    </div>
                </div>
            `;
            projectsContainer.appendChild(card);
        });
        
        // Re-initialize Vanilla Tilt for newly added cards
        VanillaTilt.init(document.querySelectorAll("[data-tilt]"));
    }

    // Call API if container exists
    if (projectsContainer) {
        fetchGitHubProjects();
    }

    // --- 12. Form Submission Prevent Default ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
            btn.disabled = true;
            
            // Simulate sending
            setTimeout(() => {
                btn.innerHTML = 'Message Sent <i class="bi bi-check-circle-fill ms-2"></i>';
                btn.classList.remove('btn-primary-gold');
                btn.classList.add('btn-success');
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.add('btn-primary-gold');
                    btn.classList.remove('btn-success');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // --- 13. Submit Review Logic ---
    const submitReviewForm = document.getElementById('submitReviewForm');
    if (submitReviewForm) {
        submitReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = submitReviewForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Submitting...';
            btn.disabled = true;

            setTimeout(() => {
                const name = document.getElementById('reviewerName').value;
                const role = document.getElementById('reviewerRole').value;
                const text = document.getElementById('reviewerText').value;
                const rating = document.getElementById('reviewerRating').value;
                
                let starsHTML = '';
                for(let i=0; i<rating; i++) starsHTML += '<i class="bi bi-star-fill"></i>';

                const slideHTML = `
                    <div class="swiper-slide">
                        <div class="review-card glass-card p-5 rounded-4 text-center mx-3 border-hover">
                            <i class="bi bi-quote fs-1 text-primary-gold mb-3 d-block opacity-50"></i>
                            <p class="lead text-heading fst-italic mb-4">"${text}"</p>
                            <div class="text-warning mb-3">${starsHTML}</div>
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff" alt="Client" class="rounded-circle mb-3 shadow" width="70" height="70">
                            <h5 class="fw-bold text-heading mb-1">${name}</h5>
                            <p class="text-muted-custom mb-0 small">${role}</p>
                        </div>
                    </div>
                `;

                const swiperInstance = document.querySelector('.reviewsSwiper').swiper;
                swiperInstance.prependSlide(slideHTML);
                swiperInstance.slideTo(0); // Go to newly added review

                btn.innerHTML = 'Review Added <i class="bi bi-check-circle-fill ms-2"></i>';
                btn.classList.remove('btn-primary-gold');
                btn.classList.add('btn-success');
                
                setTimeout(() => {
                    const modalEl = document.getElementById('reviewModal');
                    const modal = bootstrap.Modal.getInstance(modalEl);
                    modal.hide();
                    
                    submitReviewForm.reset();
                    btn.innerHTML = originalText;
                    btn.classList.add('btn-primary-gold');
                    btn.classList.remove('btn-success');
                    btn.disabled = false;
                }, 1500);

            }, 1000);
        });
    }

});
