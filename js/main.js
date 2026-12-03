
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    // Open or close the mobile navigation
    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close navigation after clicking a link
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close navigation when clicking outside the menu
    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}


/* =========================================
   2. PROFILE IMAGE FALLBACK
========================================= */

const profileImage = document.getElementById("profile-image");
const portraitPlaceholder = document.getElementById(
    "portrait-placeholder"
);

if (profileImage && portraitPlaceholder) {

    // Display initials when the portrait image is unavailable
    profileImage.addEventListener("error", () => {

        profileImage.style.display = "none";
        portraitPlaceholder.style.display = "flex";

    });

    // Display the portrait when the image loads successfully
    profileImage.addEventListener("load", () => {

        profileImage.style.display = "block";
        portraitPlaceholder.style.display = "none";

    });

}


/* =========================================
   3. CURRENT YEAR
========================================= */

// This will be useful when we add the website footer.
const currentYear = new Date().getFullYear();

console.log("Portfolio initialized successfully.");
console.log("Current year:", currentYear);



// =========================================
// ELMS CASE STUDY - TOGGLE BUTTON
// =========================================

const caseStudyToggle = document.getElementById("case-study-toggle");
const caseStudy = document.getElementById("elms-case-study");

if (caseStudyToggle && caseStudy) {
    caseStudyToggle.addEventListener("click", function () {

        // Toggle the case study visibility
        const isOpen = caseStudy.classList.toggle("is-open");

        // Update the button's accessibility state
        caseStudyToggle.setAttribute("aria-expanded", isOpen);

        // Change button text and icon
        if (isOpen) {
            caseStudyToggle.innerHTML =
                'Hide Case Study <i class="fa-solid fa-arrow-up"></i>';
        } else {
            caseStudyToggle.innerHTML =
                'Explore Case Study <i class="fa-solid fa-arrow-down"></i>';
        }

    });
}


// =========================================
// NAVIGATION - ACTIVE SECTION HIGHLIGHT
// =========================================

const sections = document.querySelectorAll(
    "section[id]"
);

const navLinks = document.querySelectorAll(
    ".nav-link"
);

function updateActiveNavigation() {

    let currentSection = "home";
    const headerOffset = 120;

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= headerOffset) {
            currentSection = section.id;
        }

    });

    // Highlight the last section when reaching page bottom
    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = sections[sections.length - 1]?.id || currentSection;
    }

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

}

// Update when scrolling
window.addEventListener("scroll", updateActiveNavigation);

// Update when page loads
window.addEventListener("load", updateActiveNavigation);


/* ========================================
   INTERACTIVE EXPERIENCE TIMELINE
======================================== */

const experienceTimeline = document.querySelector(".experience-timeline");
const timelineOrb = document.getElementById("timeline-orb");
const experienceCards = document.querySelectorAll(".experience-card");

function updateExperienceTimeline() {
    if (!experienceTimeline || !timelineOrb || experienceCards.length === 0) {
        return;
    }

    const timelineRect = experienceTimeline.getBoundingClientRect();
    const timelineTop = window.scrollY + timelineRect.top;

    // Reference point: middle of the visitor's screen
    const scrollPosition = window.scrollY + window.innerHeight * 0.5;

    let activeCard = null;
    let closestDistance = Infinity;
    let targetOrbPosition = 0;

    // Find the marker closest to the screen's reference point
    experienceCards.forEach(card => {
        const marker = card.querySelector(".experience-marker");

        if (!marker) return;

        const markerRect = marker.getBoundingClientRect();

        const markerCenter =
            window.scrollY + markerRect.top + markerRect.height / 2;

        const distance = Math.abs(markerCenter - scrollPosition);

        if (distance < closestDistance) {
            closestDistance = distance;
            activeCard = card;
            targetOrbPosition = markerCenter - timelineTop;
        }
    });

    if (!activeCard) return;

    // Move the orb to the center of the active marker
    timelineOrb.style.top = `${targetOrbPosition - timelineOrb.offsetHeight / 2}px`;

    // Reveal only the active experience image
    experienceCards.forEach(card => {
        card.classList.toggle("image-active", card === activeCard);
    });
}

window.addEventListener("scroll", updateExperienceTimeline);
window.addEventListener("resize", updateExperienceTimeline);
window.addEventListener("load", updateExperienceTimeline);

updateExperienceTimeline();




/* =========================================
   INTERACTIVE SERVICES
========================================= */

(() => {

    function initializeServices() {

        const servicesLayout = document.querySelector(".services-layout");
        const featuredService = document.querySelector(".featured-service");

        if (!servicesLayout || !featuredService) return;

        // Main featured service elements
        const visualTitle = document.getElementById("service-visual-title");
        const category = document.getElementById("service-category");
        const featuredTitle = document.getElementById("featured-service-title");
        const featuredDescription = document.getElementById("featured-service-description");
        const featuredTags = document.getElementById("featured-service-tags");

        // Details panel elements
        const detailsPanel = document.getElementById("service-details-panel");
        const detailsTitle = document.getElementById("service-details-title");
        const detailsDescription = document.getElementById("service-details-description");
        const capabilitiesList = document.getElementById("service-capabilities");
        const deliverablesList = document.getElementById("service-deliverables");
        const detailsImage = document.getElementById("service-details-image");
        // Buttons
        const serviceCards = document.querySelectorAll(".service-card");
        const exploreButton = document.querySelector(".service-explore-btn");
        const closeButton = document.getElementById("close-service-details");

        if (
            !visualTitle ||
            !category ||
            !featuredTitle ||
            !featuredDescription ||
            !featuredTags ||
            !detailsPanel ||
            !detailsTitle ||
            !detailsDescription ||
            !capabilitiesList ||
            !deliverablesList ||
            !closeButton
        ) return;


        // SERVICE INFORMATION
        const services = {

            web: {
                number: "01",
                category: "CORE SERVICE",
                title: "Web & System Development",
                visual: "WEB & SYSTEM DEVELOPMENT",
                image: "assets/images/Technology portfolio visual.png",

                description:
                    "Designing and developing digital experiences and functional systems that turn complex requirements into practical solutions.",

                tags: [
                    "Web Development",
                    "System Development",
                    "UI / UX"
                ],

                details:
                    "From websites to custom web-based systems, I develop practical digital solutions focused on usability, functionality, and solving real-world problems.",

                capabilities: [
                    "Website design and development",
                    "Custom web-based system development",
                    "Frontend development and interface design",
                    "Database integration and system functionality",
                    "Responsive and user-focused experiences"
                ],

                deliverables: [
                    "Responsive websites",
                    "Functional web applications",
                    "Custom management systems",
                    "User-friendly digital interfaces"
                ]
            },


            analytics: {
                number: "02",
                category: "DATA & INSIGHTS",
                title: "Data Analytics & Reporting",
                visual: "DATA ANALYTICS & REPORTING",
                image: "assets/images/image reference.jpg",

                description:
                    "Transforming raw data into meaningful insights through structured reports, dashboards, and data-driven analysis.",

                tags: [
                    "Data Analysis",
                    "Dashboards",
                    "Business Reporting"
                ],

                details:
                    "I organize and analyze business data to help identify patterns, monitor performance, understand results, and support better decision-making.",

                capabilities: [
                    "Data cleaning and organization",
                    "Sales and performance analysis",
                    "Dashboard and report development",
                    "Trend and performance monitoring",
                    "Data interpretation and recommendations"
                ],

                deliverables: [
                    "Interactive dashboards",
                    "Structured business reports",
                    "Performance summaries",
                    "Actionable data insights"
                ]
            },


            marketing: {
                number: "03",
                category: "DIGITAL STRATEGY",
                title: "Digital Marketing & Strategy",
                visual: "DIGITAL MARKETING & STRATEGY",
                image: "assets/images/branded_content.jpg",

                description:
                    "Connecting creative content, audience engagement, and business objectives through thoughtful digital strategies.",

                tags: [
                    "Social Media",
                    "Content Strategy",
                    "Digital Branding"
                ],

                details:
                    "I combine creative content, audience understanding, and performance evaluation to help businesses communicate their value and strengthen their digital presence.",

                capabilities: [
                    "Social media content planning",
                    "Content creation and visual design",
                    "Brand messaging and positioning",
                    "Audience engagement strategy",
                    "Social media performance evaluation"
                ],

                deliverables: [
                    "Social media content calendars",
                    "Branded graphics and creatives",
                    "Digital marketing strategies",
                    "Performance reports and insights"
                ]
            },


            systems: {
                number: "04",
                category: "SYSTEMS & PROCESS",
                title: "Systems Analysis & Process Improvement",
                visual: "SYSTEMS ANALYSIS & PROCESS IMPROVEMENT",
                image: "assets/images/system_analyst.jpg",

                description:
                    "Identifying workflow challenges and developing practical solutions that improve efficiency and organization.",

                tags: [
                    "Systems Analysis",
                    "Process Mapping",
                    "Problem Solving"
                ],

                details:
                    "I examine existing workflows, identify operational challenges, and translate requirements into structured improvements and practical system solutions.",

                capabilities: [
                    "Requirements gathering and analysis",
                    "Workflow assessment",
                    "Process documentation",
                    "Problem identification",
                    "System planning and improvement recommendations"
                ],

                deliverables: [
                    "Process documentation",
                    "Workflow diagrams",
                    "System requirements",
                    "Improvement recommendations"
                ]
            }

        };


        // UPDATE FEATURED SERVICE
        function updateFeaturedService(serviceKey) {

            const service = services[serviceKey];

            if (!service) return;

            featuredService.dataset.service = serviceKey;

            visualTitle.textContent = service.visual;

            category.textContent =
                `${service.number} / ${service.category}`;

            featuredTitle.textContent = service.title;

            featuredDescription.textContent = service.description;

            // Update service tags
            featuredTags.replaceChildren();

            service.tags.forEach(tag => {

                const tagElement = document.createElement("span");

                tagElement.textContent = tag;

                featuredTags.appendChild(tagElement);

            });

            // Update Explore button
            if (exploreButton) {

                exploreButton.dataset.service = serviceKey;

                exploreButton.setAttribute(
                    "aria-label",
                    `Explore ${service.title}`
                );

            }

        }


        // UPDATE DETAILS PANEL

        // UPDATE DETAILS PANEL
        function updateServiceDetails(serviceKey) {

            const service = services[serviceKey];

            if (!service) return;

            if (detailsImage) {
                detailsImage.src = service.image;
                detailsImage.alt = `${service.title} conceptual preview`;
            }

            detailsTitle.textContent = service.title;
            detailsDescription.textContent = service.details;

            // Update capabilities
            capabilitiesList.replaceChildren();

            service.capabilities.forEach(item => {
                const listItem = document.createElement("li");
                listItem.textContent = item;
                capabilitiesList.appendChild(listItem);
            });

            // Update deliverables
            deliverablesList.replaceChildren();

            service.deliverables.forEach(item => {
                const listItem = document.createElement("li");
                listItem.textContent = item;
                deliverablesList.appendChild(listItem);
            });
        }


        // SERVICE TRANSITION STATE
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let activeServiceKey = null;
        let switchTimer = null;
        let closeAnimationHandler = null;


        // UPDATE SELECTED SERVICE
        function updateSelectedCard(serviceKey) {

            serviceCards.forEach(card => {

                const isSelected =
                    card.dataset.service === serviceKey;

                card.classList.toggle("active", isSelected);

                card.setAttribute(
                    "aria-pressed",
                    String(isSelected)
                );

            });
        }


        // OPEN SERVICE DETAILS
        function openService(serviceKey, triggerElement) {

            if (!services[serviceKey]) return;

            // Cancel any pending close animation
            if (closeAnimationHandler) {
                detailsPanel.removeEventListener(
                    "animationend",
                    closeAnimationHandler
                );

                closeAnimationHandler = null;
            }

            detailsPanel.classList.remove("closing");

            // Cancel any previous content switch
            if (switchTimer !== null) {
                clearTimeout(switchTimer);
                switchTimer = null;
            }

            detailsPanel.classList.remove("is-switching");

            // First opening
            if (detailsPanel.hidden) {

                updateServiceDetails(serviceKey);
                activeServiceKey = serviceKey;

                detailsPanel.hidden = false;

            }

            // Switching to another service
            else if (activeServiceKey !== serviceKey) {

                if (prefersReducedMotion) {

                    updateServiceDetails(serviceKey);
                    activeServiceKey = serviceKey;

                } else {

                    detailsPanel.classList.add("is-switching");

                    switchTimer = window.setTimeout(() => {

                        updateServiceDetails(serviceKey);
                        activeServiceKey = serviceKey;

                        requestAnimationFrame(() => {
                            detailsPanel.classList.remove("is-switching");
                        });

                        switchTimer = null;

                    }, 180);

                }
            }

            updateSelectedCard(serviceKey);

            servicesLayout.classList.add("details-open");

            lastTrigger = triggerElement || exploreButton;
        }


        // CLOSE SERVICE DETAILS
        let lastTrigger = exploreButton;


        function finishClose() {

            if (closeAnimationHandler) {
                detailsPanel.removeEventListener(
                    "animationend",
                    closeAnimationHandler
                );

                closeAnimationHandler = null;
            }

            if (switchTimer !== null) {
                clearTimeout(switchTimer);
                switchTimer = null;
            }

            detailsPanel.hidden = true;

            detailsPanel.classList.remove(
                "closing",
                "is-switching"
            );

            servicesLayout.classList.remove("details-open");

            // Restore the default featured service
            updateFeaturedService("web");

            // Clear selected service
            updateSelectedCard(null);

            activeServiceKey = null;

            // Restore keyboard focus
            if (lastTrigger && document.contains(lastTrigger)) {
                lastTrigger.focus();
            }
        }


        function closeService() {

            if (
                detailsPanel.hidden ||
                detailsPanel.classList.contains("closing")
            ) {
                return;
            }

            if (switchTimer !== null) {
                clearTimeout(switchTimer);
                switchTimer = null;
            }

            detailsPanel.classList.remove("is-switching");
            detailsPanel.classList.add("closing");

            // Reduced-motion users should not wait for an animation
            if (prefersReducedMotion) {
                finishClose();
                return;
            }

            closeAnimationHandler = function (event) {

                // Ignore animations coming from child elements
                if (
                    event.target !== detailsPanel ||
                    event.animationName !== "spotlightExit"
                ) {
                    return;
                }

                finishClose();
            };

            detailsPanel.addEventListener(
                "animationend",
                closeAnimationHandler
            );
        }



        // SUPPORTING SERVICE BUTTONS
        serviceCards.forEach(card => {

            card.addEventListener("click", () => {

                const serviceKey = card.dataset.service;

                openService(serviceKey, card);

            });

        });


        // FEATURED SERVICE EXPLORE BUTTON
        if (exploreButton) {

            exploreButton.addEventListener("click", () => {

                openService("web", exploreButton);

            });

        }


        // CLOSE BUTTON
        closeButton.addEventListener("click", closeService);


        // ESCAPE KEY
        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                !detailsPanel.hidden
            ) {
                closeService();
            }

        });


        // INITIAL STATE
        updateFeaturedService("web");

        updateSelectedCard(null);

        detailsPanel.hidden = true;

    }


    // Initialize after the HTML is ready
    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeServices
        );

    } else {

        initializeServices();

    }

})();


// =========================================
// CONTACT FORM - FORMSPREE
// =========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const formStatus = document.getElementById("form-status");
    const submitButton = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const originalButtonText = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";
        formStatus.className = "form-status";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                formStatus.classList.add("success");

                contactForm.reset();
            } else {
                formStatus.textContent =
                    "Something went wrong. Please try again.";

                formStatus.classList.add("error");
            }

        } catch (error) {
            formStatus.textContent =
                "Unable to send your message. Please check your connection and try again.";

            formStatus.classList.add("error");
        }

        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
    });
}

// =========================================
// MOTION SYSTEM — SECTION REVEALS
// =========================================

(() => {
    const revealElements = document.querySelectorAll(
        "[data-motion-reveal]"
    );

    if (!revealElements.length) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Show content immediately if motion is disabled
    // or IntersectionObserver is unsupported.
    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    document.body.classList.add("motion-reveal-ready");

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
})();


/* =========================================
   NAVBAR — ENERGY VIDEO ON NAVIGATION
========================================= */

(() => {
    const navbar = document.querySelector(".navbar");
    const energyVideo = document.querySelector(".nav-energy-video");

    if (!navbar || !energyVideo) return;

    let restartPending = false;

    function playNavbarEnergy() {

        // Restart the video from the beginning
        energyVideo.pause();

        try {
            energyVideo.currentTime = 0;
        } catch (error) {
            restartPending = true;
        }

        // Show the energy layer
        navbar.classList.add("nav-energy-playing");

        // Play the video
        const playPromise = energyVideo.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.warn("Navbar energy video could not play:", error);
                navbar.classList.remove("nav-energy-playing");
            });
        }
    }

    // Restart if the video metadata wasn't ready yet
    energyVideo.addEventListener("loadedmetadata", () => {
        if (restartPending) {
            restartPending = false;
            energyVideo.currentTime = 0;
            energyVideo.play().catch(() => {});
        }
    });

    // Hide the effect when the video finishes
    energyVideo.addEventListener("ended", () => {
        navbar.classList.remove("nav-energy-playing");
    });

    // Play whenever a navbar link or button is pressed
    navbar.addEventListener("click", event => {
        const navigationControl = event.target.closest("a, button");

        if (!navigationControl || !navbar.contains(navigationControl)) {
            return;
        }

        playNavbarEnergy();
    });

})();
