
// ==================================
// 1. SELECT HTML ELEMENTS
// ==================================

const sections = document.querySelectorAll(".section");

const navLinks = document.querySelectorAll(".navigation a");


// ==================================
// 2. SCROLL SPY
// ==================================

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentSection = entry.target.id;

                // Remove active class from all links
                navLinks.forEach((link) => {

                    link.classList.remove("active");

                });

                // Find the matching navigation link
                const activeLink = document.querySelector(
                    `.navigation a[href="#${currentSection}"]`
                );

                // Add active class
                if (activeLink) {

                    activeLink.classList.add("active");

                }

            }

        });

    },

    {
        root: null,
        threshold: 0.35
    }

);


// ==================================
// 3. OBSERVE ALL SECTIONS
// ==================================

sections.forEach((section) => {

    observer.observe(section);

});


// ==================================
// 4. SMOOTH NAVIGATION
// ==================================

navLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            targetSection.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        }

    });

});
