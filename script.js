// Interactive JavaScript for De Horizon website

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Highlight active navigation item based on scroll position
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('nav a');

    function highlightNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNav);

    // Add hover effects to text blocks
    const textBlocks = document.querySelectorAll('.text-block');
    textBlocks.forEach(block => {
        block.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        });

        block.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        });
    });

    // Sunrise animation enhancement
    const sunrise = document.querySelector('.sunrise');
    let sunriseDirection = 1;
    let sunrisePosition = 0;

    function animateSunrise() {
        sunrisePosition += sunriseDirection * 0.5;
        if (sunrisePosition > 50 || sunrisePosition < -50) {
            sunriseDirection *= -1;
        }
        sunrise.style.transform = `translateY(${sunrisePosition}px)`;
        requestAnimationFrame(animateSunrise);
    }

    animateSunrise();

    // Typing effect for slogan
    const slogan = document.querySelector('.slogan');
    const sloganText = slogan.textContent;
    slogan.textContent = '';
    let i = 0;

    function typeSlogan() {
        if (i < sloganText.length) {
            slogan.textContent += sloganText.charAt(i);
            i++;
            setTimeout(typeSlogan, 100);
        }
    }

    setTimeout(typeSlogan, 1000);

    // Logo click interaction
    const logo = document.querySelector('.logo svg');
    logo.addEventListener('click', function() {
        this.style.animation = 'spin 1s ease-in-out';
        setTimeout(() => {
            this.style.animation = '';
        }, 1000);
    });

    // Add spin animation to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        nav a.active {
            background-color: rgba(255, 255, 255, 0.4);
            transform: scale(1.1);
        }
    `;
    document.head.appendChild(style);

    // Parallax effect for background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        document.body.style.backgroundPosition = `0 ${rate}px`;
    });

    // Random color change for h2 borders on hover
    const h2Elements = document.querySelectorAll('h2');
    h2Elements.forEach(h2 => {
        h2.addEventListener('mouseenter', function() {
            const colors = ['#FFD700', '#FFA500', '#87CEEB', '#FF6347', '#32CD32'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            this.style.borderBottomColor = randomColor;
        });

        h2.addEventListener('mouseleave', function() {
            this.style.borderBottomColor = '#87CEEB';
        });
    });

    // Fade in sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    textBlocks.forEach(block => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(30px)';
        block.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(block);
    });

    // Click counter for logo (fun interaction)
    let clickCount = 0;
    logo.addEventListener('click', function() {
        clickCount++;
        if (clickCount === 5) {
            alert('🌅 Gefeliciteerd! Je hebt de horizon bereikt! Een nieuwe start wacht op je.');
            clickCount = 0;
        }
    });
});