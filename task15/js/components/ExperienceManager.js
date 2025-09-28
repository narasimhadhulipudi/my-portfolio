// Experience Section Management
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
        // Update active state
        this.companyItems.forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-company="${company}"]`).classList.add('active');

        // Update job details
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

        // Update responsibilities
        jobResponsibilities.innerHTML = '';
        job.responsibilities.forEach(responsibility => {
            const li = document.createElement('li');
            li.textContent = responsibility;
            jobResponsibilities.appendChild(li);
        });
    }
}

export default ExperienceManager;
