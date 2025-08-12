document.addEventListener('DOMContentLoaded', () => {

    // --- Skill Bar Animation on Scroll ---
    const skillSections = document.querySelectorAll('#skills');
    const animateSkills = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressFills = entry.target.querySelectorAll('.progress-fill');
                progressFills.forEach(fill => {
                    const progress = fill.dataset.progress;
                    fill.style.width = progress + '%';
                });
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    };

    const skillObserver = new IntersectionObserver(animateSkills, {
        threshold: 0.5 // Trigger when 50% of the section is visible
    });

    skillSections.forEach(section => {
        skillObserver.observe(section);
    });

    // --- Project Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and add to the clicked one
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.dataset.filter;

            projectItems.forEach(item => {
                const categories = item.dataset.category.split(' '); // Handle multiple categories

                if (filterValue === 'all' || categories.includes(filterValue)) {
                    item.style.display = 'block'; // Show item
                } else {
                    item.style.display = 'none'; // Hide item
                }
            });
        });
    });

    // --- FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.closest('.faq-item');
            const faqAnswer = faqItem.querySelector('.faq-answer');

            if (faqItem.classList.contains('active')) {
                faqItem.classList.remove('active');
                faqAnswer.style.maxHeight = null; // Collapse
            } else {
                // Close other open FAQ items
                faqQuestions.forEach(otherQuestion => {
                    const otherItem = otherQuestion.closest('.faq-item');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherItem.classList.contains('active') && otherItem !== faqItem) {
                        otherItem.classList.remove('active');
                        otherAnswer.style.maxHeight = null;
                    }
                });

                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px'; // Expand
            }
        });
    });

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('.main-nav a, .know-me-more').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });

            // Update active class for nav items
            document.querySelectorAll('.main-nav a').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // --- Highlight active nav item on scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.main-nav a');

    const activateNavLink = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // Adjust for header height
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', activateNavLink);
    activateNavLink(); // Call on load to set initial active section

    // --- Color Switcher ---
    const colorDots = document.querySelectorAll('.color-dot');
    const root = document.documentElement; // Get the :root element

    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            // Remove active class from all dots
            colorDots.forEach(d => d.classList.remove('active'));
            // Add active class to the clicked dot
            dot.classList.add('active');

            // Change the primary color CSS variable
            const newColor = dot.dataset.color;
            root.style.setProperty('--primary-color', newColor);
        });
    });

});