/**
 * Main Script
 * Handles interactions, form submission, and utilities.
 */

document.addEventListener('DOMContentLoaded', () => {
    initForm();
    initQRCode();
    initGDPR();
    initTelephony();
    initGSAP();
    initStickyHeader();
    initSmoothScroll();
});

/* Smooth Scroll */
function initSmoothScroll() {
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Only handle internal links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - (headerHeight + 20);
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without jump
                    history.pushState(null, null, href);
                }
            }
        });
    });
}

/* Contact Form Handling */
function initForm() {
    const form = document.getElementById('contact-form');
    const statusDiv = document.getElementById('form-status');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        // Lock UI
        btn.disabled = true;
        btn.innerHTML = 'TRANSMITTING...';
        statusDiv.innerHTML = '';
        statusDiv.className = '';

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                statusDiv.innerText = 'MISSION COMPLETE: DATA TRANSMITTED.';
                statusDiv.classList.add('success');
                form.reset();
            } else {
                throw new Error('Server rejected transmission.');
            }
        } catch (error) {
            statusDiv.innerText = 'ERROR: LINK FAILURE. TRY DIRECT COMMS.';
            statusDiv.classList.add('error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = originalText;
        }
    });
}

/* QR Code */
function initQRCode() {
    const trigger = document.getElementById('qr-trigger');
    const container = document.getElementById('qr-container');
    
    if (!trigger || !container) return;

    trigger.addEventListener('click', () => {
        container.classList.toggle('hidden');
        
        if (!container.classList.contains('hidden') && container.innerHTML.trim() === '') {
            // Lazy load QR code
            // Using a public API for now to generate QR - ideally stick to local library or static image
            // For a static site, we can use an external service or a lightweight JS lib. 
            // Here, let's use a reliable simple API for the prototype.
            const url = window.location.href;
            const size = 150;
            const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(url)}`;
            
            const img = document.createElement('img');
            img.src = qrSrc;
            img.alt = 'QR Code to this page';
            container.appendChild(img);
        }
    });
}

/* GDPR Cookie Consent - Minimalist */
function initGDPR() {
    const banner = document.getElementById('cookie-banner');
    const btn = document.getElementById('accept-cookies');
    const viewBtn = document.getElementById('view-cookies');
    
    const CONSENT_KEY = 'anth_pro_consent';

    if (!localStorage.getItem(CONSENT_KEY)) {
        setTimeout(() => banner.classList.remove('hidden'), 1000);
    }

    btn.addEventListener('click', () => {
        localStorage.setItem(CONSENT_KEY, 'true');
        banner.classList.add('hidden');
    });

    viewBtn.addEventListener('click', () => {
        banner.classList.remove('hidden');
    });
}

/* Telephony Optimizations */
function initTelephony() {
    // Detect mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        if (!isMobile) {
            // On desktop, changing 'Call' to just show the number on hover or click might be better,
            // but standard behavior is usually opening Facetime/Skype. We leave as is but tooltip could be added.
            link.title = "Call via connected device";
        }
    });
}

/* GSAP Animations */
function initGSAP() {
    gsap.registerPlugin(ScrollTrigger, TextPlugin);

    // Typing Animation for Tagline
    const tagline = document.getElementById('typing-tagline');
    if (tagline) {
        const finalContent = "Junior Fullstack .NET Developer // Systems Engineer";
        const typoContent = "Junior Fullstack .NET Devloper";
        
        tagline.innerText = ""; // Clear initial
        
        const tl = gsap.timeline({ defaults: { ease: "none" } });
        
        // Type the initial string with typo
        tl.to(tagline, {
            duration: 1.5,
            text: typoContent,
            delay: 0.5
        })
        // Pause to see the typo
        .to({}, { duration: 0.5 }) 
        // Backspace the typo part
        .to(tagline, {
            duration: 0.4,
            text: "Junior Fullstack .NET ",
        })
        // Type the correct final string
        .to(tagline, {
            duration: 1.5,
            text: finalContent,
            ease: "power1.inOut",
            onComplete: () => tagline.classList.add('done')
        });
    }

    // Section Fade-In on Scroll
    const sections = gsap.utils.toArray('.section');
    sections.forEach((section, i) => {
        gsap.fromTo(section, 
            { 
                opacity: 0, 
                y: 30 
            }, 
            {
                opacity: 1, 
                y: 0,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // Special Header Animation
    gsap.from(".header", {
        opacity: 0,
        y: -50,
        duration: 1.2,
        ease: "power3.out"
    });
}

/* Sticky Header Utilities */
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

