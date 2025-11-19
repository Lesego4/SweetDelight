// script.js - Sweet Delights Bakery Enhanced Functionality

document.addEventListener("DOMContentLoaded", function () {
    // ========== MOBILE NAVIGATION ==========
    function initMobileNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const nav = document.querySelector('header nav');
        
        if (hamburger && nav) {
            hamburger.addEventListener('click', function() {
                this.classList.toggle('active');
                nav.classList.toggle('active');
            });
            
            // Close menu when clicking on a link
            document.querySelectorAll('header nav a').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    nav.classList.remove('active');
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!e.target.closest('header') && nav.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    nav.classList.remove('active');
                }
            });
        }
    }

    // ========== ENQUIRY FORM VALIDATION ==========
    const enquiryForm = document.getElementById("enquiryForm");
    if (enquiryForm) {
        enquiryForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Inputs
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            // Error containers
            const nameError = document.getElementById("nameError");
            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");

            // Clear old errors
            nameError.textContent = "";
            emailError.textContent = "";
            messageError.textContent = "";

            let hasError = false;

            // Validate Name
            if (name === "") {
                nameError.textContent = "Please enter your full name.";
                hasError = true;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === "") {
                emailError.textContent = "Please enter your email address.";
                hasError = true;
            } else if (!emailRegex.test(email)) {
                emailError.textContent = "Please enter a valid email address.";
                hasError = true;
            }

            // Validate Message
            if (message === "") {
                messageError.textContent = "Please enter your message.";
                hasError = true;
            }

            // If errors exist → stop
            if (hasError) return;

            // If no errors → show success
            messageError.style.color = "green";
            messageError.textContent = `Thank you, ${name}! Your enquiry has been submitted successfully.`;

            enquiryForm.reset();
        });
    }

    // ========== CONTACT FORM VALIDATION & EMAIL PROCESSING ==========
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Inputs
            const name = document.getElementById("contactName").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const phone = document.getElementById("contactPhone").value.trim();
            const service = document.getElementById("contactService").value;
            const message = document.getElementById("contactMessage").value.trim();

            // Error containers
            const nameError = document.getElementById("contactNameError");
            const emailError = document.getElementById("contactEmailError");
            const phoneError = document.getElementById("contactPhoneError");
            const messageError = document.getElementById("contactMessageError");
            const successMessage = document.getElementById("contactSuccess");

            // Clear old errors and success message
            nameError.textContent = "";
            emailError.textContent = "";
            phoneError.textContent = "";
            messageError.textContent = "";
            successMessage.style.display = "none";

            let hasError = false;

            // Validate Name
            if (name === "") {
                nameError.textContent = "Please enter your full name.";
                hasError = true;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === "") {
                emailError.textContent = "Please enter your email address.";
                hasError = true;
            } else if (!emailRegex.test(email)) {
                emailError.textContent = "Please enter a valid email address.";
                hasError = true;
            }

            // Validate Phone (optional but if provided, must be valid)
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (phone !== "" && !phoneRegex.test(phone)) {
                phoneError.textContent = "Please enter a valid phone number.";
                hasError = true;
            }

            // Validate Message
            if (message === "") {
                messageError.textContent = "Please enter your message.";
                hasError = true;
            }

            // If errors exist → stop
            if (hasError) return;

            // Simulate email sending (in real implementation, use PHP/Node.js backend)
            simulateEmailSending(name, email, phone, service, message);

            // Show success message
            successMessage.style.display = "block";
            successMessage.textContent = `Thank you, ${name}! Your message has been sent successfully. We'll get back to you within 24 hours.`;

            contactForm.reset();
        });
    }

    // ========== ACCORDION FUNCTIONALITY ==========
    document.querySelectorAll('.accordion-header').forEach(button => {
        button.addEventListener('click', () => {
            const accordionContent = button.nextElementSibling;
            
            // Close all other accordions
            document.querySelectorAll('.accordion-content').forEach(content => {
                if (content !== accordionContent) {
                    content.classList.remove('active');
                }
            });
            
            // Toggle current accordion
            accordionContent.classList.toggle('active');
        });
    });

    // ========== TABS FUNCTIONALITY ==========
    const tabHeaders = document.querySelectorAll(".tab-header");
    tabHeaders.forEach(header => {
        header.addEventListener("click", function () {
            const tabId = this.getAttribute("data-tab");
            
            // Remove active class from all headers and contents
            document.querySelectorAll(".tab-header").forEach(h => h.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
            
            // Add active class to clicked header and corresponding content
            this.classList.add("active");
            document.getElementById(tabId).classList.add("active");
        });
    });

    // ========== MODAL FUNCTIONALITY ==========
    const modal = document.getElementById("bookingModal");
    const openModalBtn = document.getElementById("openModal");
    const closeModalBtn = document.querySelector(".close-modal");

    if (openModalBtn) {
        openModalBtn.addEventListener("click", function () {
            modal.style.display = "block";
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });
    }

    // Close modal when clicking outside
    window.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // ========== INTERACTIVE MAP FUNCTIONALITY ==========
    function initInteractiveMap() {
        const interactiveMap = document.getElementById('interactiveMap');
        const mapOverlay = document.getElementById('mapOverlay');
        const mapEmbed = document.getElementById('mapEmbed');
        
        if (interactiveMap) {
            // Click to show embedded map
            interactiveMap.addEventListener('click', function() {
                mapEmbed.style.display = 'block';
                interactiveMap.style.display = 'none';
                mapOverlay.style.display = 'none';
            });
            
            // Also allow overlay click
            mapOverlay.addEventListener('click', function() {
                mapEmbed.style.display = 'block';
                interactiveMap.style.display = 'none';
                mapOverlay.style.display = 'none';
            });
        }
    }

    // ========== SEARCH FUNCTIONALITY ==========
    const searchBox = document.getElementById("searchBox");
    const searchResults = document.getElementById("searchResults");

    if (searchBox) {
        searchBox.addEventListener("input", function () {
            const searchTerm = this.value.toLowerCase().trim();
            
            if (searchTerm.length < 2) {
                searchResults.innerHTML = "";
                return;
            }

            // Simulate search results (in real implementation, fetch from server)
            const results = performSearch(searchTerm);
            displaySearchResults(results);
        });
    }

    // ========== REAL-TIME CONTENT ==========
    // Real-time Clock
    function updateClock() {
        const now = new Date();
        const clockElement = document.getElementById("realTimeClock");
        if (clockElement) {
            clockElement.textContent = now.toLocaleTimeString();
        }
    }

    // Update clock every second
    setInterval(updateClock, 1000);
    updateClock(); // Initial call

    // Visitor Counter (simulated)
    const visitorCounter = document.getElementById("visitorCounter");
    if (visitorCounter) {
        let count = localStorage.getItem('visitorCount') || 125;
        count = parseInt(count) + 1;
        localStorage.setItem('visitorCount', count);
        visitorCounter.textContent = count.toLocaleString();
    }

    // ========== SMOOTH SCROLLING ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Initialize all functionality
    initMobileNavigation();
    initInteractiveMap();
});

// ========== HELPER FUNCTIONS ==========

// Function to open Google Maps in new tab
function openGoogleMaps() {
    window.open('https://maps.app.goo.gl/zvWFeXcFw2sP6oYC7?g_st=aw', '_blank');
}

// Simulate email sending for contact form
function simulateEmailSending(name, email, phone, service, message) {
    console.log("=== SIMULATED EMAIL SENT ===");
    console.log("To: info@sweetdelights.co.za");
    console.log("Subject: New Contact Form Submission");
    console.log(`From: ${name} <${email}>`);
    console.log(`Phone: ${phone || "Not provided"}`);
    console.log(`Service Interest: ${service}`);
    console.log(`Message: ${message}`);
    console.log("=============================");
    
    // In real implementation, use:
    // fetch('send-email.php', { method: 'POST', body: formData })
    // or similar backend processing
}

// Search functionality
function performSearch(term) {
    // Mock data - in real implementation, this would come from a database
    const services = [
        { title: "Cakes", description: "Custom cakes for birthdays, weddings, and celebrations", page: "products.html" },
        { title: "Pastries", description: "Freshly baked croissants, muffins, and tarts", page: "products.html" },
        { title: "Bread", description: "Wholesome loaves baked daily with love", page: "products.html" },
        { title: "About Our Team", description: "Meet our passionate bakers", page: "about.html" },
        { title: "Contact Information", description: "Get in touch with us", page: "contact.html" },
        { title: "Custom Orders", description: "Special orders for events and celebrations", page: "enquiry.html" }
    ];

    return services.filter(service => 
        service.title.toLowerCase().includes(term) || 
        service.description.toLowerCase().includes(term)
    );
}

function displaySearchResults(results) {
    const searchResults = document.getElementById("searchResults");
    
    if (results.length === 0) {
        searchResults.innerHTML = "<p>No results found. Try different keywords.</p>";
        return;
    }

    searchResults.innerHTML = results.map(result => `
        <div class="search-result-item">
            <h4>${result.title}</h4>
            <p>${result.description}</p>
            <a href="${result.page}">Learn More</a>
        </div>
    `).join("");
}

// Form validation helper functions
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePhone(phone) {
    const regex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return regex.test(phone);
}