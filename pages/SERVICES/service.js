
const SERVICES_DATA = [
    {
        num: "01",
        title: "Software Development",
        description:
            "Custom software applications designed around business requirements, workflows and operational goals.",
        image:
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></svg>`,
        highlights: [
            "Tailored enterprise & workflow automation platforms",
            "Clean, modular architecture built for long-term maintainability",
            "Seamless integration with existing databases and third-party APIs"
        ]
    },
    {
        num: "02",
        title: "Web Development",
        description:
            "Modern, responsive websites and web applications focused on performance, usability and scalability.",
        image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253" /></svg>`,
        highlights: [
            "Responsive interfaces across mobile, tablet, and desktop screens",
            "High-speed frontend rendering with React, HTML5, CSS3 & JavaScript",
            "Scalable RESTful web portals and customer dashboards"
        ]
    },
    {
        num: "03",
        title: "Mobile Application Development",
        description:
            "User-friendly mobile applications designed to connect businesses with their customers.",
        image:
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>`,
        highlights: [
            "Intuitive, customer-centric mobile user journeys",
            "Real-time push notifications, secure login, and offline resilience",
            "End-to-end API synchronization with backend cloud services"
        ]
    },
    {
        num: "04",
        title: "Cloud & DevOps Solutions",
        description:
            "Cloud infrastructure, automation and deployment workflows that support modern software delivery.",
        image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" /></svg>`,
        highlights: [
            "AWS cloud architecture provisioning, scaling, and security hardening",
            "Containerized workloads using Docker for consistent environments",
            "Automated CI/CD build, test, and zero-downtime deployment pipelines"
        ]
    },
    {
        num: "05",
        title: "AI & Automation",
        description:
            "Intelligent technology integrations and automation to improve business processes.",
        image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" /></svg>`,
        highlights: [
            "Python-powered workflow automation and intelligent data pipelines",
            "Smart document processing, assistants, and predictive insights",
            "Elimination of repetitive manual tasks across business operations"
        ]
    },
    {
        num: "06",
        title: "IT Consulting",
        description:
            "Technology guidance and practical planning to help businesses make informed digital decisions.",
        image:
            "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" /></svg>`,
        highlights: [
            "System architecture reviews, tech stack selection, and modernization roadmaps",
            "Security, performance, and cost-optimization audits",
            "Practical milestone planning aligned with business priorities"
        ]
    }
];


const TECHNOLOGIES_DATA = [
    {
        name: "HTML5",
        category: "Frontend",
        badge: "Markup",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M8.5 8h7l-.3 3.5H9l.3 3.5 2.7.8 2.7-.8.2-2"/></svg>`
    },
    {
        name: "CSS3",
        category: "Frontend",
        badge: "Styling",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 8h8l-4 3.5h3.5l-.4 4-3.1.9-3.1-.9-.2-2"/></svg>`
    },
    {
        name: "JavaScript",
        category: "Frontend",
        badge: "Language",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path stroke-linecap="round" stroke-linejoin="round" d="M10 11v5a1.5 1.5 0 0 1-3 0m9-4.5c0-.8-.7-1.5-1.5-1.5S13 10.7 13 11.5c0 2 3 1.5 3 3.5 0 .9-.7 1.5-1.5 1.5S13 15.9 13 15"/></svg>`
    },
    {
        name: "React",
        category: "Frontend",
        badge: "UI Library",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/></svg>`
    },
    {
        name: "Node.js",
        category: "Backend",
        badge: "Runtime",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 14.5V9.5l5 5V9.5"/></svg>`
    },
    {
        name: "Python",
        category: "Backend",
        badge: "AI & Backend",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c-3 0-3 1.5-3 3v2h6v1H7.5C5.5 9 4 10.3 4 12.5S5.5 16 7.5 16H9v-2c0-1.5 1.2-2.5 3-2.5h3c1.5 0 2.5-1 2.5-2.5V6c0-1.7-1.3-3-3.5-3h-2Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 21c3 0 3-1.5 3-3v-2H9v-1h7.5c2 0 3.5-1.3 3.5-3.5S18.5 8 16.5 8H15v2c0 1.5-1.2 2.5-3 2.5H9c-1.5 0-2.5 1-2.5 2.5v3c0 1.7 1.3 3 3.5 3h2Z"/></svg>`
    },
    {
        name: "Java",
        category: "Backend",
        badge: "Enterprise",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12h10v3a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-3Zm10 1h2a2 2 0 0 1 0 4h-2M5 21h12"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 8c0-1.5 1.5-2 1.5-3.5M13 8c0-1.5 1.5-2 1.5-3.5"/></svg>`
    },
    {
        name: "AWS",
        category: "Cloud & Data",
        badge: "Cloud",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M6.5 14.5h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 6.5 4 4 0 0 0 6.5 14.5Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 18c4.5 2.5 9.5 2.5 14 0m-2-1 2 1-1 2"/></svg>`
    },
    {
        name: "Docker",
        category: "Cloud & Data",
        badge: "Containers",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13h14c1.5 0 3-.8 3.5-2.2-.8-.5-1.8-.5-2.5 0-.2-1.1-1-2-2-2.3-.5.8-.5 1.8 0 2.5H3v2Zm0 0c0 4 3.2 7 7.5 7 5 0 8.5-3 9.5-7"/><path stroke-linecap="round" stroke-linejoin="round" d="M6 10h2v2H6zm3 0h2v2H9zm3 0h2v2h-2zm-3-3h2v2H9z"/></svg>`
    },
    {
        name: "SQL",
        category: "Cloud & Data",
        badge: "Database",
        logoSvg: `<svg class="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="6" rx="7" ry="3"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"/></svg>`
    }
];

let selectedServiceForModal = SERVICES_DATA[0].title;


function renderServices() {
    const grid = document.getElementById("services-grid");
    grid.innerHTML = "";

    SERVICES_DATA.forEach((service) => {
        const card = document.createElement("article");
        card.className =
            "group rounded-2xl bg-onyx border border-gold-500/20 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-gold-400/75 hover:shadow-[0_20px_45px_rgba(212,175,55,0.16)]";

        card.innerHTML = `
          <div>
            <!-- Service Image Header -->
            <div class="relative h-48 overflow-hidden bg-charcoal">
              <img
                src="${service.image}"
                alt="${service.title}"
                loading="lazy"
                onerror="this.src='https://placehold.co/800x500/18181F/D4AF37?text=${encodeURIComponent(service.title)}'"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/40 to-transparent"></div>

              <!-- Number Pill -->
              <span class="absolute top-4 left-4 px-3 py-1 rounded-lg bg-obsidian/85 backdrop-blur-md border border-gold-500/40 text-gold-400 text-xs font-extrabold tracking-widest">
                ${service.num}
              </span>

              <!-- Floating Service Icon -->
              <div class="absolute bottom-3 left-5 w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 text-obsidian flex items-center justify-center shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-110">
                ${service.iconSvg}
              </div>
            </div>

            <!-- Card Body -->
            <div class="p-6 pt-5">
              <h3 class="text-xl font-bold text-white group-hover:text-gold-300 transition-colors">
                ${service.num}. ${service.title}
              </h3>
              <p class="mt-3 text-sm text-zinc-400 leading-relaxed">
                ${service.description}
              </p>
            </div>
          </div>

          <!-- Card Footer with Learn More Link -->
          <div class="px-6 pb-6 pt-2">
            <button
              type="button"
              class="learn-more-btn inline-flex items-center gap-2 text-sm font-bold text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
            >
              <span>Learn More</span>
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        `;

        card.querySelector(".learn-more-btn").addEventListener("click", () => {
            openServiceDetailModal(service);
        });

        grid.appendChild(card);
    });
}

function renderTechnologies(filterCategory = "All") {
    const techGrid = document.getElementById("tech-grid");
    techGrid.innerHTML = "";

    const filtered =
        filterCategory === "All"
            ? TECHNOLOGIES_DATA
            : TECHNOLOGIES_DATA.filter((item) => item.category === filterCategory);

    filtered.forEach((tech) => {
        const tile = document.createElement("div");
        tile.className =
            "group rounded-2xl bg-charcoal/90 border border-gold-500/20 p-5 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/75 hover:bg-charcoal hover:shadow-[0_14px_32px_rgba(212,175,55,0.14)]";

        tile.innerHTML = `
          <div class="w-14 h-14 rounded-2xl bg-obsidian border border-gold-500/25 text-gold-400 flex items-center justify-center mb-3.5 transition-all duration-300 group-hover:scale-110 group-hover:border-gold-400 group-hover:text-gold-300">
            ${tech.logoSvg}
          </div>
          <h3 class="text-sm sm:text-base font-bold text-white group-hover:text-gold-300 transition-colors">
            ${tech.name}
          </h3>
          <span class="mt-1 text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
            ${tech.badge}
          </span>
        `;

        techGrid.appendChild(tile);
    });
}


const serviceModal = document.getElementById("service-detail-modal");

function openServiceDetailModal(service) {
    selectedServiceForModal = service.title;
    document.getElementById("modal-service-num").textContent = `${service.num}. SERVICE OVERVIEW`;
    document.getElementById("modal-service-title").textContent = service.title;
    document.getElementById("modal-service-desc").textContent = service.description;

    const list = document.getElementById("modal-service-highlights");
    list.innerHTML = "";
    service.highlights.forEach((point) => {
        const li = document.createElement("li");
        li.className = "flex items-start gap-2.5";
        li.innerHTML = `<span class="text-gold-400 font-bold">✓</span><span>${point}</span>`;
        list.appendChild(li);
    });

    serviceModal.classList.remove("hidden");
}

function closeServiceDetailModal() {
    serviceModal.classList.add("hidden");
}

document.getElementById("close-service-modal").addEventListener("click", closeServiceDetailModal);
document.getElementById("cancel-service-modal").addEventListener("click", closeServiceDetailModal);
serviceModal.addEventListener("click", (e) => {
    if (e.target === serviceModal) closeServiceDetailModal();
});

document.getElementById("modal-enquire-service-btn").addEventListener("click", () => {
    closeServiceDetailModal();
    openProjectModal(selectedServiceForModal);
});


const projectModal = document.getElementById("project-modal");
const projectSuccessBox = document.getElementById("project-success-box");

function openProjectModal(preselectedService) {
    projectSuccessBox.classList.add("hidden");
    if (preselectedService) {
        document.getElementById("client-service").value = preselectedService;
    }
    projectModal.classList.remove("hidden");
}

function closeProjectModal() {
    projectModal.classList.add("hidden");
}

document.querySelectorAll("[data-open-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal());
});

document.getElementById("close-project-modal").addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
});

document.getElementById("project-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("client-name").value.trim();
    const service = document.getElementById("client-service").value;

    projectSuccessBox.innerHTML = `<strong>Thank you, ${name}!</strong> Your inquiry for <strong>${service}</strong> has been received. Our team will reach out shortly.`;
    projectSuccessBox.classList.remove("hidden");
    e.target.reset();
});

// 7. Technology Filter Tabs & Mobile Menu
document.querySelectorAll(".tech-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tech-filter-btn").forEach((b) => {
            b.className =
                "tech-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-charcoal text-zinc-300 border border-gold-500/20 hover:border-gold-500/50 transition-all cursor-pointer";
        });
        btn.className =
            "tech-filter-btn px-4 py-2 rounded-xl text-xs font-bold bg-gold-500 text-obsidian transition-all cursor-pointer";
        renderTechnologies(btn.dataset.techFilter);
    });
});

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

mobileMenu.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("click", () => mobileMenu.classList.add("hidden"));
});

// Initialize Page
renderServices();
renderTechnologies("All");

