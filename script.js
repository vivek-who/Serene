
// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 2.0, // Slower duration for smoother feel
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 0.8, // Slightly reduce scroll speed
    smoothTouch: true,
    touchMultiplier: 2,
});

// Sync Lenis and ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Register GSAP Plugins
// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Handle smooth scrolling for anchor links using Lenis
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        // Don't scroll if it's just "#"
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if it's open
            const mobileMenu = document.getElementById('mobileMenu');
            const hamburgerBtn = document.getElementById('hamburgerBtn');
            const spans = hamburgerBtn?.querySelectorAll('span');

            if (mobileMenu && !mobileMenu.classList.contains('translate-x-full')) {
                mobileMenu.classList.add('translate-x-full');
                if (spans && spans.length >= 3) {
                    spans[0].style.transform = 'translateY(0) rotate(0)';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'translateY(0) rotate(0)';
                }
                document.body.style.overflow = '';
            }

            // Scroll cleanly using lenis.scrollTo
            lenis.scrollTo(targetElement, {
                offset: 0,
                duration: 2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
        }
    });
});

// --------------------------------------------------------------------------
// EXISTING COMPONENT LOGIC (Preserved)
// --------------------------------------------------------------------------

// About images slideshow: cross-fade every 5 seconds
(function () {
    const slides = document.querySelectorAll('.about-slide');
    if (!slides || slides.length < 2) return;
    let current = 0;
    const total = slides.length;
    setInterval(() => {
        const next = (current + 1) % total;
        slides[current].classList.remove('active');
        slides[next].classList.add('active');
        current = next;
    }, 5000);
})();

// Hero Carousel Script
let currentHeroSlide = 0;
const heroSlides = document.querySelectorAll('.hero-slide');
const totalHeroSlides = heroSlides.length;
const progressBar = document.getElementById('progressBar');

function showHeroSlide(index) {
    heroSlides.forEach(slide => {
        slide.classList.remove('active');
        slide.style.opacity = '0';
    });
    heroSlides[index].classList.add('active');
    heroSlides[index].style.opacity = '1';

    if (progressBar) {
        const progress = ((index + 1) / totalHeroSlides) * 100;
        progressBar.style.width = progress + '%';
    }
}

function nextHeroSlide() {
    currentHeroSlide = (currentHeroSlide + 1) % totalHeroSlides;
    showHeroSlide(currentHeroSlide);
}

function prevHeroSlide() {
    currentHeroSlide = (currentHeroSlide - 1 + totalHeroSlides) % totalHeroSlides;
    showHeroSlide(currentHeroSlide);
}

const nextSlideBtn = document.getElementById('nextSlide');
const prevSlideBtn = document.getElementById('prevSlide');
if (nextSlideBtn) nextSlideBtn.addEventListener('click', nextHeroSlide);
if (prevSlideBtn) prevSlideBtn.addEventListener('click', prevHeroSlide);

// Testimonials Slider Script
let currentTestimonial = 0;
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialDots = document.querySelectorAll('.testimonial-dot');
const totalTestimonials = testimonialSlides.length;

function showTestimonial(index) {
    if (!testimonialSlides.length) return;
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    testimonialDots.forEach(dot => dot.classList.remove('active'));

    testimonialSlides[index].classList.add('active');
    if (testimonialDots[index]) testimonialDots[index].classList.add('active');
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    showTestimonial(currentTestimonial);
}

const nextTestBtn = document.getElementById('nextTestimonial');
const prevTestBtn = document.getElementById('prevTestimonial');
const nextTestBtnMobile = document.getElementById('nextTestimonialMobile');
const prevTestBtnMobile = document.getElementById('prevTestimonialMobile');

if (nextTestBtn) nextTestBtn.addEventListener('click', nextTestimonial);
if (prevTestBtn) prevTestBtn.addEventListener('click', prevTestimonial);
if (nextTestBtnMobile) nextTestBtnMobile.addEventListener('click', nextTestimonial);
if (prevTestBtnMobile) prevTestBtnMobile.addEventListener('click', prevTestimonial);

testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

// Mobile Hamburger Menu Setup
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
        const isOpen = !mobileMenu.classList.contains('translate-x-full');

        // Toggle slide-in menu
        mobileMenu.classList.toggle('translate-x-full');

        // Animate hamburger to 'X' (spans inside the button)
        const spans = hamburgerBtn.querySelectorAll('span');
        if (!isOpen) {
            // Opening
            spans[0].style.transform = 'translateY(8px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';

            // Disable scroll on body
            document.body.style.overflow = 'hidden';

            // Animate menu links staggered
            gsap.fromTo(mobileMenu.querySelectorAll('.nav-link, .mt-auto > p'),
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 0.2, ease: 'power3.out' }
            );
        } else {
            // Closing
            spans[0].style.transform = 'translateY(0) rotate(0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'translateY(0) rotate(0)';

            // Re-enable scroll
            document.body.style.overflow = '';
        }
    });

    // Close menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            const spans = hamburgerBtn.querySelectorAll('span');
            mobileMenu.classList.add('translate-x-full');
            spans[0].style.transform = 'translateY(0) rotate(0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'translateY(0) rotate(0)';
            document.body.style.overflow = '';
        });
    });
}

// --------------------------------------------------------------------------
// DYNAMIC DOCUMENT TITLE
// --------------------------------------------------------------------------
let titleAlternator = true;
const titleText1 = "Serene";
const titleText2 = "By Vivek";

setInterval(() => {
    document.title = titleAlternator ? titleText1 : titleText2;
    titleAlternator = !titleAlternator;
}, 2000);

// --------------------------------------------------------------------------
// NEW CRAZY ADVANCED ANIMATIONS
// --------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {

    // 1. HERO TEXT REVEAL
    // Split the hero title into words/chars
    if (document.querySelector('.hero-title')) {
        const typeSplit = new SplitType('.hero-title', { types: 'lines, words' });

        // Wrap lines in overflow hidden for the reveal effect
        document.querySelectorAll('.hero-title .line').forEach(line => {
            const wrapper = document.createElement('div');
            wrapper.style.overflow = 'hidden';
            line.parentNode.insertBefore(wrapper, line);
            wrapper.appendChild(line);
        });

        gsap.from(typeSplit.words, {
            y: '100%',
            opacity: 0,
            duration: 1.5,
            ease: 'power4.out',
            stagger: 0.1,
            delay: 0.5
        });
    }

    // Hero Description Fade Up
    gsap.from('.hero-desc', {
        y: 30,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 1.2
    });

    // Hero Button Fade Up
    gsap.from('#heroSection .glass-btn', {
        y: 20,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 1.4,
        stagger: 0.1
    });

    // 2. PARALLAX IMAGES ACROSS THE SITE
    // Select all substantial images for a parallax effect
    // Exclude slideshow images, testimonial images, and founder card images to avoid conflict
    const parallaxImages = document.querySelectorAll('img:not(.about-slide):not(.testimonial-slide img):not(.group img)');
    parallaxImages.forEach(img => {
        gsap.to(img, {
            yPercent: -15, // Move image up slightly as we scroll down
            ease: 'none',
            scrollTrigger: {
                trigger: img,
                start: 'top bottom', // Start when image enters viewport
                end: 'bottom top',   // End when image leaves viewport
                scrub: true
            }
        });
    });

    // 3. SECTION HEADINGS REVEAL (Standardized Classy Reveal)
    const headings = document.querySelectorAll('.dm-36, .dm-32');
    headings.forEach(heading => {
        // Split text
        const split = new SplitType(heading, { types: 'lines, words' });

        // Create animation
        gsap.from(split.words, {
            scrollTrigger: {
                trigger: heading,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: '100%',
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.05
        });
    });

    // 4. PROPERTY GALLERY (Amenity Cards) - Staggered Fade Up
    const galleryItems = document.querySelectorAll('.bg-white .flex-wrap > div'); // Targeting the amenity divs
    if (galleryItems.length > 0) {
        gsap.from(galleryItems, {
            scrollTrigger: {
                trigger: galleryItems[0].parentElement,
                start: 'top 80%',
            },
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: 'expo.out'
        });
    }

    // 5. STATS COUNTER ANIMATION
    const stats = document.querySelectorAll('.inter-bold'); // Targeting the 12K+, 6K+, etc.
    stats.forEach(stat => {
        const textElement = stat;
        const finalValueStr = textElement.innerText;
        const hasK = finalValueStr.includes('K');
        const hasPlus = finalValueStr.includes('+');
        const hasPercent = finalValueStr.includes('%');

        // Parser logic to get the number
        let endValue = parseFloat(finalValueStr.replace(/[^0-9.]/g, ''));

        if (!isNaN(endValue)) {
            ScrollTrigger.create({
                trigger: stat,
                start: "top 85%",
                once: true,
                onEnter: () => {
                    let obj = { val: 0 };
                    gsap.to(obj, {
                        val: endValue,
                        duration: 2,
                        ease: "power2.out",
                        onUpdate: () => {
                            let formatted = Math.ceil(obj.val);
                            if (hasK) formatted += 'K';
                            if (hasPlus) formatted += '+';
                            if (hasPercent) formatted += '%';
                            textElement.innerText = formatted;
                        }
                    });
                }
            });
        }
    });

    // 6. FLOOR PLANS - STACKING EFFECT ENHANCEMENT
    // The CSS 'sticky' takes care of the positioning, but let's add a scale/opacity effect 
    // to the cards as they go *under* the next one.
    const floorPlanCards = document.querySelectorAll('.sticky');
    floorPlanCards.forEach((card, i) => {
        // We want the card to fade out/scale down as it hits the top and the next one comes
        // It's sticky at 'top-24', so we trigger when it reaches near the top

        // Since sticky is relative to the parent, this is tricky with GSAP. 
        // A simpler classy effect is just a reveal on entry.
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 90%"
            },
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // 7. FOOTER REVEAL (The "Curtain" Effect)
    // We set the footer to fixed bottom, and the last section to have a marginBottom equal to footer height
    // This creates a window reveal effect.

    // NOTE: This usually requires modifying CSS dynamically.
    const footer = document.querySelector('footer');
    const lastSection = document.querySelector('section:last-of-type'); // Founders section?

    if (footer && lastSection) {
        // We'll use ScrollTrigger to create a parallax effect for the footer content
        // rather than the full curtain effect which can be buggy with sticky headers.
        gsap.from(footer.querySelectorAll('div, h2, p, ul, li'), {
            y: 50,
            opacity: 0,
            stagger: 0.05,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: footer,
                start: "top 90%"
            }
        });
    }

    // 8. MAGNETIC BUTTONS (Just for fun Classy touch)
    const buttons = document.querySelectorAll('button:not(.glass-btn):not(#prevTestimonial):not(#nextTestimonial):not([id*="Slide"]):not(.rounded-full.border-2):not(#subscribeBtn)');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                duration: 0.3,
                x: x * 0.2, // Movement intensity
                y: y * 0.2,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                duration: 0.5,
                x: 0,
                y: 0,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // 9. SUBSCRIBE FORM HANDLING
    const subscribeForm = document.getElementById('subscribeForm');
    const subscribeMsg = document.getElementById('subscribeMsg');
    if (subscribeForm && subscribeMsg) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            // Show the thank you message
            subscribeMsg.classList.remove('opacity-0');
            subscribeMsg.classList.add('opacity-100');

            // Hide it and clear input after 3 seconds
            setTimeout(() => {
                subscribeMsg.classList.remove('opacity-100');
                subscribeMsg.classList.add('opacity-0');
                subscribeForm.reset();
            }, 3000);
        });
    }

    // 10. CUSTOM CURSOR (Follower Dot)
    const cursorDot = document.querySelector('.custom-cursor-dot');
    const heroSection = document.getElementById('heroSection');

    if (cursorDot) {
        // Track mouse position
        let mouseX = 0;
        let mouseY = 0;

        // The dot position (instant)
        let dotX = 0;
        let dotY = 0;

        // Listen for mouse movement
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Animation loop for smooth cursor tracking
        gsap.ticker.add(() => {
            // Lerp (Linear Interpolation) for smooth following
            // Dot follows almost instantly
            dotX += (mouseX - dotX) * 0.8;
            dotY += (mouseY - dotY) * 0.8;

            // Apply positions instantly via GSAP set (better performance than regular CSS updates)
            gsap.set(cursorDot, { x: dotX, y: dotY });
        });

        // Hover Effects for Interactables (Links, Buttons)
        const interactables = document.querySelectorAll('a, button, input, .testimonial-dot');

        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('custom-cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('custom-cursor-hover');
            });
        });

        // Invert Cursor Colors Over Hero Section (Dark Background)
        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-invert');
            });
            heroSection.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-invert');
            });
        }
    }

});
