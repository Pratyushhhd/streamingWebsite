function openMobileMenu() {
            document.getElementById('siteMobileMenu').classList.add('active');
            document.getElementById('overlayMobile').classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeMobileMenu() {
            document.getElementById('siteMobileMenu').classList.remove('active');
            document.getElementById('overlayMobile').classList.remove('active');
            document.body.style.overflow = '';
        }

        document.getElementById('overlayMobile').addEventListener('click', closeMobileMenu);

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    closeMobileMenu();
                }
            });
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.property-item, .box-feature, .person, .feature-h').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

        // Property nav pagination
        document.querySelectorAll('.property-nav span').forEach(span => {
            span.addEventListener('click', function () {
                document.querySelectorAll('.property-nav span').forEach(s => s.classList.remove('active'));
                this.classList.add('active');
            });
        });