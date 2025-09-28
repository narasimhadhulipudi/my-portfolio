// Fallback script for browsers that don't support ES6 modules
// This will be loaded if the main module fails

// Theme Toggle Functionality
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'dark';
        this.init();
    }

    init() {
        this.setTheme(this.theme);
        this.bindEvents();
    }

    setTheme(theme) {
        this.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
            const sunIcon = themeBtn.querySelector('.fa-sun');
            const moonIcon = themeBtn.querySelector('.fa-moon');
            
            if (theme === 'dark') {
                sunIcon.style.opacity = '0';
                moonIcon.style.opacity = '1';
            } else {
                sunIcon.style.opacity = '1';
                moonIcon.style.opacity = '0';
            }
        }
    }

    toggleTheme() {
        const newTheme = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    bindEvents() {
        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => this.toggleTheme());
        }
    }
}

// Navigation Management
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        window.addEventListener('scroll', this.throttle(() => {
            this.handleScroll();
        }, 10));
    }

    handleScroll() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                navbar.style.backdropFilter = 'blur(20px)';
            } else {
                navbar.style.background = 'var(--bg-primary)';
                navbar.style.backdropFilter = 'none';
            }
        }
    }

    throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Experience Management
class ExperienceManager {
    constructor() {
        this.companyItems = document.querySelectorAll('.company-item');
        this.jobDetails = document.querySelector('.job-details');
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupJobData();
    }

    setupJobData() {
        this.jobData = {
            selfbook: {
                title: "Software Developer (Remote)",
                company: "Selfbook / US - New York",
                dates: "Jun 2021 - Present",
                responsibilities: [
                    "Developing screens and UI components for the web application using React and Tailwind",
                    "Fixing UI Issues and integrating backend APIs with Redux Saga"
                ]
            },
            wevoz: {
                title: "Frontend Developer",
                company: "Wevoz / US - California",
                dates: "Mar 2020 - May 2021",
                responsibilities: [
                    "Built responsive web applications using React and Vue.js",
                    "Collaborated with design team to implement pixel-perfect UI components",
                    "Optimized application performance and improved loading times"
                ]
            },
            freebeings: {
                title: "Full Stack Developer",
                company: "FreeBeings / Remote",
                dates: "Jan 2019 - Feb 2020",
                responsibilities: [
                    "Developed full-stack applications using Node.js and React",
                    "Implemented RESTful APIs and database design",
                    "Worked with agile development methodologies"
                ]
            },
            tdf: {
                title: "Junior Developer",
                company: "TDF / UK - London",
                dates: "Jun 2018 - Dec 2018",
                responsibilities: [
                    "Assisted in developing web applications using JavaScript and CSS",
                    "Participated in code reviews and team meetings",
                    "Learned modern development practices and tools"
                ]
            },
            upwork: {
                title: "Freelance Developer",
                company: "Upwork / Remote",
                dates: "2017 - Present",
                responsibilities: [
                    "Completed various web development projects for clients worldwide",
                    "Specialized in React, Vue.js, and Node.js development",
                    "Maintained high client satisfaction ratings"
                ]
            },
            shoppy: {
                title: "Web Developer",
                company: "Shoppy / Remote",
                dates: "2016 - 2017",
                responsibilities: [
                    "Developed e-commerce solutions and payment integrations",
                    "Worked with PHP, JavaScript, and MySQL",
                    "Implemented responsive design principles"
                ]
            }
        };
    }

    bindEvents() {
        this.companyItems.forEach(item => {
            item.addEventListener('click', () => {
                const company = item.dataset.company;
                this.selectCompany(company);
            });
        });
    }

    selectCompany(company) {
        this.companyItems.forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-company="${company}"]`).classList.add('active');

        const job = this.jobData[company];
        if (job) {
            this.updateJobDetails(job);
        }
    }

    updateJobDetails(job) {
        const jobTitle = this.jobDetails.querySelector('.job-title');
        const jobCompany = this.jobDetails.querySelector('.job-company');
        const jobDates = this.jobDetails.querySelector('.job-dates');
        const jobResponsibilities = this.jobDetails.querySelector('.job-responsibilities');

        jobTitle.textContent = job.title;
        jobCompany.textContent = job.company;
        jobDates.textContent = job.dates;

        jobResponsibilities.innerHTML = '';
        job.responsibilities.forEach(responsibility => {
            const li = document.createElement('li');
            li.textContent = responsibility;
            jobResponsibilities.appendChild(li);
        });
    }
}

// Scroll Arrow
class ScrollArrow {
    constructor() {
        this.scrollIndicator = document.getElementById('scroll-indicator');
        this.init();
    }

    init() {
        this.bindEvents();
        this.handleScroll();
    }

    bindEvents() {
        if (this.scrollIndicator) {
            this.scrollIndicator.addEventListener('click', () => {
                this.scrollToTop();
            });
        }

        window.addEventListener('scroll', this.throttle(() => {
            this.handleScroll();
        }, 10));
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    handleScroll() {
        if (this.scrollIndicator) {
            if (window.scrollY > 300) {
                this.scrollIndicator.style.opacity = '1';
                this.scrollIndicator.style.visibility = 'visible';
            } else {
                this.scrollIndicator.style.opacity = '0';
                this.scrollIndicator.style.visibility = 'hidden';
            }
        }
    }

    throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize all components
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new NavigationManager();
    new ExperienceManager();
    new ScrollArrow();
    
    console.log('%c🚀 Portfolio Loaded!', 'color: #8b5cf6; font-size: 16px; font-weight: bold;');
});
