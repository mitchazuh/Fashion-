// ===============================
// MOSEMMA COLLECTIONS JAVASCRIPT
// ===============================

// Newsletter Form
const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(e) {

        e.preventDefault();

        alert("Thank you for subscribing to MOSEMMA COLLECTIONS!");

        newsletterForm.reset();

    });

}

// Contact Form
const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        alert("Your message has been sent successfully!");

        contactForm.reset();

    });

}

// Search Button
const searchButton = document.querySelector(".search-box button");

if (searchButton) {

    searchButton.addEventListener("click", function() {

        const searchInput =
        document.querySelector(".search-box input");

        if (searchInput.value.trim() === "") {

            alert("Please enter a search term.");

        } else {

            alert(
                "You searched for: " +
                searchInput.value
            );

        }

    });

}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Welcome Message
window.addEventListener("load", function() {

    console.log(
        "Welcome to MOSEMMA COLLECTIONS"
    );

});

// WhatsApp Button Animation
const whatsapp =
document.querySelector(".whatsapp");

if (whatsapp) {

    setInterval(() => {

        whatsapp.classList.toggle("pulse");

    }, 1000);

}