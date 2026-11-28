
const sections = document.querySelectorAll(".page-section[id]");
const navLinks = document.querySelectorAll(".navigation a");

// Observe sections as they enter the visible area
const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            const currentId = entry.target.id;

            navLinks.forEach((link) => {

                const active =
                    link.getAttribute("href") === `#${currentId}`;

                link.classList.toggle("active", active);

                if (active) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }

            });

        });

    },
    {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0
    }
);

// Start observing every section
sections.forEach((section) => {
    sectionObserver.observe(section);
});

      
