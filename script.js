document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = mobileNavToggle.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // Close mobile menu when nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                const icon = mobileNavToggle.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            }
        });
    });

    // 2. Active Section Highlight on Scroll
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*='${sectionId}']`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // 3. Interactive Resume Modal Logic
    const resumeModal = document.getElementById('resume-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const resumeTriggers = document.querySelectorAll('.resume-trigger-btn');

    function openResumeModal() {
        if (resumeModal) {
            resumeModal.classList.add('open');
            resumeModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        }
    }

    function closeResumeModal() {
        if (resumeModal) {
            resumeModal.classList.remove('open');
            resumeModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Restore background scroll
        }
    }

    // Attach click handlers to all View Resume triggers
    resumeTriggers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openResumeModal();
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeResumeModal);
    }

    // Close on backdrop click outside dialog
    if (resumeModal) {
        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                closeResumeModal();
            }
        });
    }

    // Close on ESC key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && resumeModal && resumeModal.classList.contains('open')) {
            closeResumeModal();
        }
    });

    // 4. Quick Copy Email Address Action
    const copyEmailCard = document.getElementById('copy-email-card');
    const copyEmailText = document.getElementById('copy-email-text');
    const checkIcon = copyEmailCard ? copyEmailCard.querySelector('.check-icon') : null;

    if (copyEmailCard) {
        copyEmailCard.addEventListener('click', () => {
            const email = 'aakritisoni20@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                if (copyEmailText) copyEmailText.textContent = 'Copied to Clipboard!';
                if (checkIcon) checkIcon.style.display = 'inline-block';

                setTimeout(() => {
                    if (copyEmailText) copyEmailText.textContent = 'Copy Email Address';
                    if (checkIcon) checkIcon.style.display = 'none';
                }, 2500);
            }).catch(() => {
                alert('Email address: aakritisoni20@gmail.com');
            });
        });
    }
});
