// Better Call Saul Website JavaScript

const API_BASE = 'http://localhost:3000/api';

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadConsultations();
    loadTestimonials();
    setupNavigation();
    setupContactForm();
    setupVideoPlaceholder();
});

// Smooth scroll navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Load consultations from API
async function loadConsultations() {
    try {
        const response = await fetch(`${API_BASE}/consultations`);
        const consultations = await response.json();
        
        const grid = document.getElementById('consultations-grid');
        grid.innerHTML = consultations.map(consultation => `
            <div class="consultation-card">
                <h3>${consultation.title}</h3>
                <p>${consultation.description}</p>
                <p><strong>Duration:</strong> ${consultation.duration}</p>
                <div class="consultation-price">${consultation.price}</div>
                <button class="cta-button" style="margin-top: 1rem; font-size: 0.7rem; padding: 0.75rem 1.5rem;" 
                        onclick="requestConsultation('${consultation.title}')">
                    REQUEST CONSULTATION
                </button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading consultations:', error);
        document.getElementById('consultations-grid').innerHTML = 
            '<p style="text-align: center; color: var(--accent-pink);">Unable to load consultations. Better call Saul directly!</p>';
    }
}

// Load testimonials from API
async function loadTestimonials() {
    try {
        const response = await fetch(`${API_BASE}/testimonials`);
        const testimonials = await response.json();
        
        const grid = document.getElementById('testimonials-grid');
        grid.innerHTML = testimonials.map(testimonial => `
            <div class="testimonial-card">
                <p class="testimonial-text">${testimonial.text}</p>
                <div class="testimonial-name">- ${testimonial.name}</div>
                <div class="testimonial-rating">${'⭐'.repeat(testimonial.rating)}</div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading testimonials:', error);
        document.getElementById('testimonials-grid').innerHTML = 
            '<p style="text-align: center; color: var(--accent-pink);">Unable to load testimonials.</p>';
    }
}

// Setup contact form
function setupContactForm() {
    const form = document.getElementById('contact-form');
    const messageDiv = document.getElementById('form-message');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };
        
        try {
            const response = await fetch(`${API_BASE}/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                messageDiv.textContent = result.message;
                messageDiv.className = 'form-message success';
                form.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    messageDiv.className = 'form-message';
                }, 5000);
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            messageDiv.textContent = 'Error sending message. Please try again or call directly!';
            messageDiv.className = 'form-message error';
        }
    });
}

// Request consultation
function requestConsultation(consultationType) {
    const name = prompt('Enter your name:');
    if (!name) return;
    
    const email = prompt('Enter your email:');
    if (!email) return;
    
    const phone = prompt('Enter your phone number:');
    if (!phone) return;
    
    const preferredDate = prompt('Preferred date (optional):') || 'ASAP';
    
    fetch(`${API_BASE}/consultation-request`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name,
            email,
            phone,
            consultationType,
            preferredDate
        })
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            alert(result.message);
        }
    })
    .catch(error => {
        alert('Error submitting request. Better call Saul directly at (505) 503-4455!');
    });
}

// Setup video placeholder
function setupVideoPlaceholder() {
    const placeholder = document.querySelector('.video-placeholder');
    if (placeholder) {
        placeholder.addEventListener('click', () => {
            alert('🎬 Video consultation coming soon! For now, better call Saul at (505) 503-4455!');
        });
    }
}

// Add scroll effect to navigation
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
