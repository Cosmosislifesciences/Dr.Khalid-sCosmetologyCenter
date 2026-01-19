// script.js

document.addEventListener('DOMContentLoaded', function() {
    // Services Data
    const services = [
        {
            icon: 'fas fa-broadcast-tower',
            title: 'Permanent Laser Hair Reduction',
            description: 'Advanced laser technology for permanent hair removal with minimal discomfort.'
        },
        {
            icon: 'fas fa-palette',
            title: 'Nd:YAG Q Switch Laser',
            description: 'For tattoo removal, pigmentation, birth marks, and various skin lesions.'
        },
        {
            icon: 'fas fa-bolt',
            title: 'Electrocautery/Radio Frequency',
            description: 'Precise removal of skin tags, warts, moles and other benign growths.'
        },
        {
            icon: 'fas fa-procedures',
            title: 'Cosmetic Surgery for Vitiligo',
            description: 'Surgical treatments for vitiligo including skin grafting and micropigmentation.'
        },
        {
            icon: 'fas fa-cut',
            title: 'Minor Skin Procedures',
            description: 'Comedone extraction, Milia extraction, scar revision, cyst excision and more.'
        },
        {
            icon: 'fas fa-thumbtack',
            title: 'Nail Surgeries',
            description: 'Treatment for ingrown nails, nail infections, and other nail disorders.'
        },
        {
            icon: 'fas fa-dot-circle',
            title: 'Micro Pigmentation',
            description: 'Permanent makeup and cosmetic tattooing for eyebrows, lips, and scar camouflage.'
        },
        {
            icon: 'fas fa-spa',
            title: 'Microdermabrasion/Microneedling',
            description: 'Skin rejuvenation treatments for improved texture, tone, and reduced scars.'
        },
        {
            icon: 'fas fa-vial',
            title: 'Chemical Peeling',
            description: 'Superficial to medium depth peels for acne, pigmentation, and anti-aging.'
        },
        {
            icon: 'fas fa-syringe',
            title: 'PRP & Growth Factor Treatment',
            description: 'Platelet-rich plasma therapy for hair restoration and facial rejuvenation.'
        },
        {
            icon: 'fas fa-sun',
            title: 'Phototherapy',
            description: 'UVB phototherapy for vitiligo, psoriasis, eczema and other skin conditions.'
        },
        {
            icon: 'fas fa-user-md',
            title: 'Consultation & Diagnosis',
            description: 'Comprehensive skin examination and diagnosis for various dermatological conditions.'
        }
    ];

    // Gallery Data
    const galleryItems = [
        {
            title: 'Laser Hair Reduction',
            type: 'before',
            description: 'Before treatment'
        },
        {
            title: 'Laser Hair Reduction',
            type: 'after',
            description: 'After 6 sessions'
        },
        {
            title: 'Acne Scar Treatment',
            type: 'before',
            description: 'Before microneedling'
        },
        {
            title: 'Acne Scar Treatment',
            type: 'after',
            description: 'After 4 sessions'
        },
        {
            title: 'Pigmentation Treatment',
            type: 'before',
            description: 'Hyperpigmentation before'
        },
        {
            title: 'Pigmentation Treatment',
            type: 'after',
            description: 'After chemical peeling'
        },
        {
            title: 'Hair Growth Treatment',
            type: 'before',
            description: 'Hair thinning before PRP'
        },
        {
            title: 'Hair Growth Treatment',
            type: 'after',
            description: 'After 3 PRP sessions'
        }
    ];

    // Initialize services
    const servicesContainer = document.querySelector('#services .row');
    services.forEach(service => {
        const serviceCol = document.createElement('div');
        serviceCol.className = 'col-lg-4 col-md-6';
        serviceCol.innerHTML = `
            <div class="service-card">
                <div class="service-icon">
                    <i class="${service.icon}"></i>
                </div>
                <h4>${service.title}</h4>
                <p>${service.description}</p>
            </div>
        `;
        servicesContainer.appendChild(serviceCol);
    });

    // Initialize gallery
    const galleryContainer = document.querySelector('.gallery-container');
    galleryItems.forEach(item => {
        const galleryCol = document.createElement('div');
        galleryCol.className = 'col-lg-3 col-md-4 col-sm-6';
        galleryCol.innerHTML = `
            <div class="gallery-item">
                <div class="gallery-image ${item.type}">
                    <i class="fas fa-${item.type === 'before' ? 'user-injured' : 'user-check'}"></i>
                    <p>${item.type.toUpperCase()}</p>
                </div>
                <div class="gallery-info">
                    <h5>${item.title}</h5>
                    <p>${item.description}</p>
                </div>
            </div>
        `;
        galleryContainer.appendChild(galleryCol);
    });

    // Contact form submission
    const contactForm = document.getElementById('appointmentForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!name || !phone || !message) {
            alert('Please fill in all required fields (Name, Phone, and Message).');
            return;
        }
        
        // Create email body
        const emailBody = `
Appointment Request from Dr. Khalid's Clinic Website:

Name: ${name}
Phone: ${phone}
Email: ${email || 'Not provided'}
Service Interested In: ${service || 'Not specified'}

Message:
${message}
        `;
        
        // Encode the email body for mailto link
        const mailtoLink = `mailto:drkhalid4u@gmail.com?subject=Appointment Request from ${name}&body=${encodeURIComponent(emailBody)}`;
        
        // Open default email client
        window.location.href = mailtoLink;
        
        // Show success message
        alert('Thank you! Your appointment request has been prepared. Please send the email that opens to complete your booking.');
        
        // Reset form
        contactForm.reset();
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // Close mobile navbar if open
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
        }
    });

    // WhatsApp button functionality
    const whatsappButtons = document.querySelectorAll('.btn-success');
    whatsappButtons.forEach(button => {
        if (button.textContent.includes('WhatsApp')) {
            button.addEventListener('click', function(e) {
                if (!this.getAttribute('target')) {
                    e.preventDefault();
                    const phone = '+919596447384';
                    const message = 'Hi, I would like to book an appointment at Dr. Khalid\'s Skin and Cosmetology Center.';
                    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
                }
            });
        }
    });

    // Add current year to footer copyright
    const currentYear = new Date().getFullYear();
    const copyrightElement = document.querySelector('.copyright');
    if (copyrightElement) {
        copyrightElement.innerHTML = `© 2013-${currentYear} Dr. Khalid's Skin & Cosmetology Center. All rights reserved.`;
    }
});