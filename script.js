document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar & Mobile Menu
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuToggle.querySelector('i').classList.remove('fa-xmark');
            mobileMenuToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    // 2. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.section, .watch-card, .feature-card');
    
    // Add reveal class to elements initially
    revealElements.forEach(el => {
        // Skip hero section as it has its own animation
        if(!el.classList.contains('hero-section')) {
             el.classList.add('reveal');
        }
    });

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        document.querySelectorAll('.reveal').forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // 3. Sliding Watch Showcase Navigation
    const sliderTrack = document.querySelector('.slider-track');
    const prevBtn = document.getElementById('prev-watch');
    const nextBtn = document.getElementById('next-watch');
    
    if (sliderTrack && prevBtn && nextBtn) {
        let scrollAmount = 0;
        const slideWidth = document.querySelector('.slide').clientWidth + 20; // 20 is the gap

        nextBtn.addEventListener('click', () => {
            const maxScroll = sliderTrack.scrollWidth - sliderTrack.clientWidth;
            scrollAmount += slideWidth;
            if (scrollAmount > maxScroll) scrollAmount = 0; // Reset to start
            sliderTrack.style.transform = `translateX(-${scrollAmount}px)`;
        });

        prevBtn.addEventListener('click', () => {
            const maxScroll = sliderTrack.scrollWidth - sliderTrack.clientWidth;
            scrollAmount -= slideWidth;
            if (scrollAmount < 0) scrollAmount = maxScroll; // Go to end
            sliderTrack.style.transform = `translateX(-${scrollAmount}px)`;
        });

        // Simple Auto Scroll for showcase
        let autoScrollInterval = setInterval(() => {
             nextBtn.click();
        }, 3000);

        // Pause on hover
        const sliderContainer = document.getElementById('watch-slider');
        sliderContainer.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
        sliderContainer.addEventListener('mouseleave', () => {
            autoScrollInterval = setInterval(() => {
                 nextBtn.click();
            }, 3000);
        });
    }

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust for sticky header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth"
                });
            }
        });
    });

    // 5. Search Functionality
    const searchIcon = document.getElementById('search-icon');
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('search-input');

    if(searchIcon && searchContainer && searchInput) {
        searchIcon.addEventListener('click', () => {
            searchContainer.classList.toggle('active');
            if(searchContainer.classList.contains('active')) {
                searchInput.focus();
            }
        });

        // Handle Enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim().toLowerCase();
                if (query) {
                    // Redirect to collection.html with search query
                    window.location.href = `collection.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
    }

    // Collection Page - Filter logic based on URL params
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    
    if (searchQuery && window.location.pathname.includes('collection.html')) {
        const watchCards = document.querySelectorAll('.watch-card');
        let found = false;

        // Populate input with search query
        if(searchInput) {
            searchContainer.classList.add('active');
            searchInput.value = searchQuery;
        }

        watchCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchQuery.toLowerCase()) || desc.includes(searchQuery.toLowerCase())) {
                card.style.display = 'block';
                found = true;
            } else {
                card.style.display = 'none';
            }
        });

        // Update header
        const pageHeader = document.querySelector('.page-header h1');
        if(pageHeader) {
            pageHeader.textContent = found ? `Search Results for "${searchQuery}"` : `No Results for "${searchQuery}"`;
        }
    }

});
