
/* =========================================================
   KRITHIGA B - PORTFOLIO JAVASCRIPT
   Complete Script | 2026
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;

    /* =====================================================
       01. THEME MANAGEMENT
    ===================================================== */

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        body.classList.add("light");
    } else {
        body.classList.remove("light");
    }

    const themeButtons = document.querySelectorAll(".theme-btn");

    themeButtons.forEach(button => {

        button.addEventListener("click", () => {

            body.classList.toggle("light");

            const currentTheme = body.classList.contains("light")
                ? "light"
                : "dark";

            localStorage.setItem("portfolio-theme", currentTheme);

            // Close settings dropdown after changing theme
            const menuContainer = document.querySelector(".menu-container");
            const menuButton = document.querySelector(".menu-btn");

            menuContainer?.classList.remove("active");
            menuButton?.setAttribute("aria-expanded", "false");

        });

    });


    /* =====================================================
       02. THREE-DOT SETTINGS DROPDOWN
    ===================================================== */

    const menuContainer = document.querySelector(".menu-container");
    const menuButton = document.querySelector(".menu-btn");

    if (menuContainer && menuButton) {

        menuButton.addEventListener("click", (event) => {

            event.stopPropagation();

            const isOpen = menuContainer.classList.toggle("active");

            menuButton.setAttribute("aria-expanded", String(isOpen));

        });

        // Close when clicking outside the dropdown
        document.addEventListener("click", (event) => {

            if (!menuContainer.contains(event.target)) {

                menuContainer.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            }

        });

        // Close using Escape key
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                menuContainer.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* =====================================================
       03. MOBILE NAVIGATION
    ===================================================== */

    const nav = document.querySelector(".nav-links");
    const toggle = document.querySelector(".mobile-toggle");

    if (nav && toggle) {

        toggle.addEventListener("click", () => {

            const isOpen = nav.classList.toggle("open");

            toggle.setAttribute("aria-expanded", String(isOpen));

            toggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close mobile navigation after selecting a link
        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("open");

                toggle.setAttribute("aria-expanded", "false");

                toggle.textContent = "☰";

            });

        });

        // Close mobile navigation when clicking outside
        document.addEventListener("click", event => {

            if (
                !nav.contains(event.target) &&
                !toggle.contains(event.target)
            ) {

                nav.classList.remove("open");

                toggle.setAttribute("aria-expanded", "false");

                toggle.textContent = "☰";

            }

        });

    }


    /* =====================================================
       04. ACTIVE NAVIGATION LINK
    ===================================================== */

    const currentPage = location.pathname.split("/").pop() || "home.html";

    document.querySelectorAll(".nav-links a").forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        } else {

            link.removeAttribute("aria-current");

        }

    });


    /* =====================================================
       05. AUTOMATIC FOOTER YEAR
    ===================================================== */

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }


    /* =====================================================
       06. RESUME DOWNLOAD VISIBILITY
    ===================================================== */

    const resumeLinks = document.querySelectorAll(".resume-link");

    if (resumeLinks.length > 0) {

        fetch("assets/Krithiga_B_Resume.pdf", {
            method: "HEAD"
        })
        .then(response => {

            if (response.ok) {

                resumeLinks.forEach(link => {

                    link.hidden = false;

                });

            }

        })
        .catch(() => {

            console.log("Resume PDF is not available.");

        });

    }


    /* =====================================================
       07. EMAILJS CONTACT FORM
    ===================================================== */

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        const status = document.getElementById("form-status");

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const EMAILJS_PUBLIC_KEY = "2LM6LY1lgsYfOQPcy";

        const EMAILJS_SERVICE_ID = "service_y85h83t";

        const EMAILJS_TEMPLATE_ID = "template_d1ntz3n";


        if (typeof emailjs === "undefined") {

            if (status) {

                status.textContent =
                    "Email service could not load. Please refresh the page.";

            }

        } else {

            emailjs.init(EMAILJS_PUBLIC_KEY);

            contactForm.addEventListener("submit", async event => {

                event.preventDefault();

                if (!contactForm.reportValidity()) return;

                if (submitButton) {

                    submitButton.disabled = true;

                    submitButton.textContent = "Sending...";

                }

                if (status) {

                    status.textContent = "Sending your message...";

                }

                try {

                    await emailjs.sendForm(
                        EMAILJS_SERVICE_ID,
                        EMAILJS_TEMPLATE_ID,
                        contactForm
                    );

                    if (status) {

                        status.textContent =
                            "Your message was sent successfully. Thank you for contacting me!";

                    }

                    contactForm.reset();

                } catch (error) {

                    console.error("EmailJS Error:", error);

                    if (status) {

                        status.textContent =
                            "Sorry, your message could not be sent. Please try again later or email krithigab2004@gmail.com directly.";

                    }

                } finally {

                    if (submitButton) {

                        submitButton.disabled = false;

                        submitButton.textContent = "Submit Message ↗";

                    }

                }

            });

        }

    }


    /* =====================================================
       08. DEMO REFRESH BUTTON
    ===================================================== */

    const refreshButton = document.getElementById("demo-refresh");

    const demoStatus = document.getElementById("demo-status");

    if (refreshButton && demoStatus) {

        refreshButton.addEventListener("click", () => {

            demoStatus.textContent =
                "Sample suggestions refreshed. These remain illustrative examples, not live vacancies.";

        });

    }


    /* =====================================================
       09. REVEAL ON SCROLL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".project-card, .skill-card, .service-card, .timeline-item"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.08
        });

        revealElements.forEach(element => {

            element.classList.add("reveal-element");

            observer.observe(element);

        });

    }

});
