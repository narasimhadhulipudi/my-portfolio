// Animation Management
class AnimationManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loading');
                }
            });
        }, this.observerOptions);

        this.observeElements();
        this.initTypingAnimation();
        this.initRippleEffect();
        this.initProjectCardEffects();
    }

    observeElements() {
        const animatedElements = document.querySelectorAll(
            '.project-card, .project-card-small, .section-title, .hero-content'
        );
        animatedElements.forEach(el => {
            this.observer.observe(el);
        });
    }

    initTypingAnimation() {
        const heroName = document.querySelector('.hero-name');
        if (heroName) {
            const originalText = heroName.innerHTML;
            heroName.innerHTML = '';
            
            setTimeout(() => {
                this.typeWriter(heroName, originalText, 100);
            }, 1000);
        }
    }

    typeWriter(element, text, speed = 100) {
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }

    initRippleEffect() {
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', (e) => this.createRipple(e, button));
        });
    }

    createRipple(e, button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    initProjectCardEffects() {
        document.querySelectorAll('.project-card, .project-card-small').forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.handleMouseEnter(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.handleMouseLeave(card);
            });
        });
    }

    handleMouseEnter(card) {
        const image = card.querySelector('.project-image img');
        if (image) {
            image.style.transform = 'scale(1.05)';
            image.style.transition = 'transform 0.3s ease';
        }
    }

    handleMouseLeave(card) {
        const image = card.querySelector('.project-image img');
        if (image) {
            image.style.transform = 'scale(1)';
        }
    }
}

export default AnimationManager;
