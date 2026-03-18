

document.addEventListener("DOMContentLoaded", function(){

const container = document.getElementById("tiktokVideo");

container.innerHTML = `
<iframe
src="https://www.tiktok.com/embed/v2/7212025288975289605"
width="325"
height="575"
frameborder="0"
allowfullscreen
style="border:none;border-radius:12px;width:100%;height:575px;">
</iframe>
`;

});


// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function () {
    const themeToggle = document.querySelector('.theme-toggle');
    
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }


});

// Navbar scroll effect

window.addEventListener('scroll', function () {

    const navWrappers = document.querySelectorAll('.nav-wrapper, .nav-wrapper-blog');

    navWrappers.forEach(function (navWrapper) {

        if (window.scrollY > 50) {

            navWrapper.classList.add('scrolled');

        } else {

            navWrapper.classList.remove('scrolled');

        }

    });

});



// Hamburger menu toggle

document.addEventListener('DOMContentLoaded', function () {

    const hamburger = document.querySelector('.hamburger');

    const mobileMenu = document.querySelector('.mobile-menu');

    const mobileClose = document.getElementById('mobileClose');



    if (hamburger && mobileMenu) {

        hamburger.addEventListener('click', function () {

            hamburger.classList.toggle('active');

            mobileMenu.classList.toggle('active');

            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';

        });

    }



    if (mobileClose && mobileMenu && hamburger) {

        mobileClose.addEventListener('click', function () {

            mobileMenu.classList.remove('active');

            hamburger.classList.remove('active');

            document.body.style.overflow = '';

        });

    }



    // Mobile dropdown toggle

    const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');

    mobileDropdowns.forEach(function (dropdown) {

        const toggle = dropdown.querySelector('.mobile-dropdown-toggle');

        if (toggle) {

            // Prevent default link behavior and toggle dropdown

            toggle.addEventListener('click', function (e) {

                e.preventDefault();

                e.stopPropagation();

                

                // Close other dropdowns in the menu

                mobileDropdowns.forEach(function (otherDropdown) {

                    if (otherDropdown !== dropdown) {

                        otherDropdown.classList.remove('active');

                    }

                });

                

                // Toggle current dropdown

                dropdown.classList.toggle('active');

            });

        }

    });



    // Close mobile menu when clicking a non-dropdown link

    const mobileLinks = document.querySelectorAll('.mobile-nav-link:not(.mobile-dropdown-toggle)');

    mobileLinks.forEach(function (link) {

        link.addEventListener('click', function () {

            hamburger.classList.remove('active');

            mobileMenu.classList.remove('active');

            document.body.style.overflow = '';

        });

    });



    // ===== Marquee: seamless infinite loop with ONLY the 7 unique logos =====

    // Fixes gaps/empty space at the end of a cycle by cloning the 7-logo set

    // enough times to cover the viewport + one full set width.

    try {

        const marqueeTracks = document.querySelectorAll('.marquee-container .marquee-content');



        marqueeTracks.forEach(function (track) {

            const container = track.closest('.marquee-container');

            if (!container) return;



            // Capture the 7-logo set as authored in HTML (no duplicates required in markup)

            const originalMarkup = track.innerHTML;



            // Measure width of ONE set

            // (must be done before we clone anything)

            const oneSetWidth = track.scrollWidth;

            if (!oneSetWidth) return;



            // Tell CSS how far to translate for one full seamless cycle

            track.style.setProperty('--marquee-shift', oneSetWidth + 'px');



            // Ensure we have enough content to avoid blank space on wide screens

            const minTotalWidth = container.clientWidth + oneSetWidth;

            while (track.scrollWidth < minTotalWidth) {

                track.insertAdjacentHTML('beforeend', originalMarkup);

            }

        });

    } catch (e) {

        // No-op: marquee should not break the rest of the page

    }



    // ===== Make marquee logos and platform icons clickable and open in new tab =====

    document.addEventListener('click', function (e) {

        const clickableItem = e.target.closest('.brand-item, .platform-icon');

        if (clickableItem && clickableItem.dataset.url) {

            e.preventDefault();

            window.open(clickableItem.dataset.url, '_blank', 'noopener,noreferrer');

        }

    });

});



// Smooth scroll for anchor links

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

    anchor.addEventListener('click', function (e) {

        const href = this.getAttribute('href');

        if (href !== '#') {

            e.preventDefault();

            const target = document.querySelector(href);

            if (target) {

                target.scrollIntoView({

                    behavior: 'smooth',

                    block: 'start'

                });

            }

        }

    });

});



// Counter Animation

document.addEventListener('DOMContentLoaded', function () {

    const counters = document.querySelectorAll('.stat-number[data-target]');



    const animateCounter = function (counter) {

        const target = parseInt(counter.getAttribute('data-target'));

        const duration = 2000; // 2 seconds

        const increment = target / (duration / 16); // 60fps

        let current = 0;



        const updateCounter = function () {

            current += increment;

            if (current < target) {

                counter.textContent = formatNumber(Math.floor(current));

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = formatNumber(target);

            }

        };



        updateCounter();

    };



    const formatNumber = function (num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(0) + 'B+';
        } else if (num >= 1000000) {
            return (num / 1000000).toFixed(0) + 'M+';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K+';
        }
        return num.toString() + '+';
    };


    // Use Intersection Observer to trigger counter when visible

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, { threshold: 0.5 });



    counters.forEach(function (counter) {

        observer.observe(counter);

    });

});



// ================= WHAT WE OFFER SLIDER =================

document.addEventListener('DOMContentLoaded', function () {

    // Define the images for each slide - 4 slides for Podcasting

    const offerImages = [

        'https://i.postimg.cc/fLsZQFWt/Guest-Research-and-booking.png',  // Image 1 - Guest Research & Bookings

        'https://i.postimg.cc/jdYK8tRH/Post-Production-Image.png',  // Image 2 - Post Production

        'https://i.postimg.cc/wBB8ZBy6/Distribution.png',  // Image 3 - Distribution

        'https://i.postimg.cc/50Fd3kT9/Episode-s-Packaging.png'  // Image 4 - Episode Packaging

    ];



    const offerItems = document.querySelectorAll('.offer-item');

    const offerDots = document.querySelectorAll('.offer-dots button');

    const offerImage = document.getElementById('offerImage');



    function changeSlide(index) {

        // Remove active class from all items and dots

        offerItems.forEach(item => item.classList.remove('active'));

        offerDots.forEach(dot => dot.classList.remove('active'));



        // Add active class to selected item and dot

        if (offerItems[index]) {

            offerItems[index].classList.add('active');

        }

        if (offerDots[index]) {

            offerDots[index].classList.add('active');

        }



        // Update image with fade effect

        if (offerImage && offerImages[index]) {

            offerImage.style.opacity = '0';

            setTimeout(() => {

                offerImage.src = offerImages[index];

                offerImage.style.opacity = '1';

            }, 300);

        }

    }



    const offerDotElements = document.querySelectorAll('.offer-dots button');

    if (offerDotElements.length > 0) {

        offerDotElements.forEach((dot) => {

            dot.addEventListener('click', (e) => {

                e.preventDefault();

                const index = parseInt(dot.getAttribute('data-index'));

                changeSlide(index);

            });

        });

    }



    // Offer item click handler

    const offerItemElements = document.querySelectorAll('.offer-item');

    if (offerItemElements.length > 0) {

        offerItemElements.forEach((item) => {

            item.addEventListener('click', (e) => {

                e.preventDefault();

                const index = parseInt(item.getAttribute('data-index'));

                changeSlide(index);

            });

        });

    }

});



// Video Load Optimizations

document.addEventListener('DOMContentLoaded', () => {

    // Add load event listeners to all iframes

    const iframes = document.querySelectorAll('.reel-container iframe');

    iframes.forEach(iframe => {

        iframe.addEventListener('load', () => {

            iframe.classList.add('loaded');

        });

    });

});



// Golden Particle Animation

(function () {

    const canvas = document.getElementById('goldParticleCanvas');

    if (!canvas) return;



    const ctx = canvas.getContext('2d');

    const heroSection = canvas.closest('.hero');



    function resizeCanvas() {

        canvas.width = heroSection.offsetWidth;

        canvas.height = heroSection.offsetHeight;

    }



    resizeCanvas();

    window.addEventListener('resize', resizeCanvas);



    // Particle array

    const particles = [];

    const particleCount = 150;



    // Golden color variations

    const goldColors = [

        'rgba(255, 215, 0, 0.8)',      // Gold

        'rgba(218, 165, 32, 0.8)',     // Goldenrod

        'rgba(255, 223, 0, 0.7)',      // Golden Yellow

        'rgba(184, 134, 11, 0.8)',     // Dark Goldenrod

        'rgba(238, 232, 170, 0.6)',    // Pale Goldenrod

        'rgba(255, 185, 15, 0.7)'      // Deep Gold

    ];



    class Particle {

        constructor() {

            this.reset();

            this.y = Math.random() * canvas.height;

        }



        reset() {

            this.x = Math.random() * canvas.width;

            this.y = -10;

            this.size = Math.random() * 3 + 1;

            this.speedY = Math.random() * 0.5 + 0.2;

            this.speedX = (Math.random() - 0.5) * 0.5;

            this.color = goldColors[Math.floor(Math.random() * goldColors.length)];

            this.opacity = Math.random() * 0.5 + 0.3;

            this.twinkle = Math.random() * 0.02 + 0.01;

            this.twinkleDirection = 1;

        }



        update() {

            this.y += this.speedY;

            this.x += this.speedX;



            // Twinkle effect

            this.opacity += this.twinkle * this.twinkleDirection;

            if (this.opacity >= 0.8 || this.opacity <= 0.2) {

                this.twinkleDirection *= -1;

            }



            // Reset particle when it goes off screen

            if (this.y > canvas.height + 10) {

                this.reset();

            }



            if (this.x < -10 || this.x > canvas.width + 10) {

                this.x = Math.random() * canvas.width;

            }

        }



        draw() {

            ctx.save();

            ctx.globalAlpha = this.opacity;



            // Draw particle with glow

            const gradient = ctx.createRadialGradient(

                this.x, this.y, 0,

                this.x, this.y, this.size * 2

            );



            gradient.addColorStop(0, this.color);

            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');



            ctx.fillStyle = gradient;

            ctx.beginPath();

            ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);

            ctx.fill();



            // Draw bright center

            ctx.fillStyle = this.color;

            ctx.beginPath();

            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

            ctx.fill();



            ctx.restore();

        }

    }



    // Create particles

    for (let i = 0; i < particleCount; i++) {

        particles.push(new Particle());

    }



    // Connection lines between nearby particles

    function connectParticles() {

        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;

                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(dx * dx + dy * dy);



                if (distance < 120) {

                    ctx.save();

                    ctx.strokeStyle = `rgba(255, 215, 0, ${0.15 * (1 - distance / 120)})`;

                    ctx.lineWidth = 0.5;

                    ctx.beginPath();

                    ctx.moveTo(particles[i].x, particles[i].y);

                    ctx.lineTo(particles[j].x, particles[j].y);

                    ctx.stroke();

                    ctx.restore();

                }

            }

        }

    }



    function animate() {

        // Clear canvas (transparent to let other backgrounds show)

        ctx.clearRect(0, 0, canvas.width, canvas.height);



        // Draw connection lines

        connectParticles();



        // Update and draw particles

        particles.forEach(particle => {

            particle.update();

            particle.draw();

        });



        requestAnimationFrame(animate);

    }



    // Start animation

    animate();

})();







// Initialize Orb animation when DOM is ready

document.addEventListener('DOMContentLoaded', function () {

    if (typeof Orb !== 'undefined') {

        new Orb('orb-container', {

            backgroundColor: '#000000',

            hoverIntensity: 0.2,

            rotateOnHover: true,

            forceHoverState: false,

            hue: 0

        });

    }



    // Case study filtering functionality

    const filterAll = document.getElementById('filter-all');



    // Only initialize filtering if we're on the case study page

    if (filterAll) {

        const filterPodcasting = document.getElementById('filter-podcasting');

        const filterContentCreation = document.getElementById('filter-content-creation');

        const filterResearchBased = document.getElementById('filter-research-based');

        const filterEndToEnd = document.getElementById('filter-end-to-end');

        const caseStudyItems = document.querySelectorAll('.case-study-item');

        const emptyState = document.querySelector('.empty-state');



        const filterBtns = [filterAll, filterPodcasting, filterContentCreation, filterResearchBased, filterEndToEnd];



        // Add click event listeners using addEventListener

        filterAll.addEventListener('click', function (e) {

            e.preventDefault();

            applyFilter('all');

        });



        filterPodcasting.addEventListener('click', function (e) {

            e.preventDefault();

            applyFilter('podcasting');

        });



        filterContentCreation.addEventListener('click', function (e) {

            e.preventDefault();

            applyFilter('content-creation');

        });



        filterResearchBased.addEventListener('click', function (e) {

            e.preventDefault();

            applyFilter('research-based');

        });



        filterEndToEnd.addEventListener('click', function (e) {

            e.preventDefault();

            applyFilter('end-to-end');

        });



        // Filter function

        const applyFilter = function (category) {

            // Remove active class from all buttons

            filterBtns.forEach(btn => {

                if (btn) btn.classList.remove('active');

            });



            // Add active class to the clicked button

            switch (category) {

                case 'all':

                    filterAll.classList.add('active');

                    break;

                case 'podcasting':

                    filterPodcasting.classList.add('active');

                    break;

                case 'content-creation':

                    filterContentCreation.classList.add('active');

                    break;

                case 'research-based':

                    filterResearchBased.classList.add('active');

                    break;

                case 'end-to-end':

                    filterEndToEnd.classList.add('active');

                    break;

            }



            // Filter case study items

            let visibleCount = 0;

            caseStudyItems.forEach(item => {

                const itemCategory = item.getAttribute('data-category');



                if (category === 'all' || itemCategory === category) {

                    item.style.display = 'flex';

                    visibleCount++;

                } else {

                    item.style.display = 'none';

                }

            });



            // Show/hide empty state

            if (visibleCount === 0) {

                emptyState.style.display = 'flex';

            } else {

                emptyState.style.display = 'none';

            }

        };

    }

});





