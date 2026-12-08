// ═══════════════════════════════════════════════
//  projects.js — Aarav Shah Portfolio
// ═══════════════════════════════════════════════

const PROJECTS = [
        {
        tag: "Hackathon Winner · GDG Baroda Top Project",
        title: "Agent-2 — AI Agent for Coding & Security Testing",
        descDesktop: `An 18-tool open-source autonomous agent with a CLI, web UI, persistent memory and 2,670 automated tests. Built to help developers and security researchers automate coding, analysis and security testing workflows.<br><br>Trusted by the community with 160+ GitHub stars and 30+ forks. Recognised with 2nd place at Mecia Hacks 3.0, SVIT Vasad (2026) and selected in GDG Baroda Top Projects 2026.`,

descMobile: `An 18-tool open-source AI agent with CLI, web UI, persistent memory and 2,670 tests for coding and security testing.<br><br>160+ stars, 30+ forks. 2nd place at Mecia Hacks 3.0. Selected in GDG Baroda Top Projects 2026.`,
        stack: ["Python", "Flask", "Socket.IO", "SQLite", "Gemini API", "CLI / Web UI"],
        img: "assets/projects/Agent2.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/Agent-2",
        live: "https://agent2.aaravshah.xyz"
    },
    {
        tag: "Open-Source Recon Tooling",
        title: "ffuf-GUI & subfinder-GUI",
        descDesktop: `An open-source web-based fuzzer and a Node.js subdomain scanner built for reconnaissance workflows. Includes 3 attack modes, live results, response filtering and 3 export formats.<br><br>Designed to make fast, structured recon accessible from a clean browser interface.`,
        descMobile: `An open-source web fuzzer and Node.js subdomain scanner with 3 attack modes, live results, filtering and 3 export formats.`,
        stack: ["JavaScript", "Node.js", "ffuf", "subfinder", "Web UI"],
        img: "assets/projects/Recon-Tooling.svg",
        youtube: null,
        github: "https://github.com/aaravshah1311/ffuf-GUI",
        live: null
    },
    {
        tag: "Full Stack",
        title: "Event-Managemet",
        descDesktop: `A highly secure Event Management System built with Node.js and MySQL, featuring a centralized admin dashboard, real-time logs, attendance tracking, and timers for efficient event management.<br><br>This platform was built to manage operations for a 5-day event in Ahmedabad, Gujarat.`,
        descMobile: `A secure Node.js and MySQL Event Management System with an admin dashboard, real-time logs, and attendance tracking.<br><br>Developed for a 5-day event in Ahmedabad, Gujarat.`,
        stack: ["Node.js", "MySQL", "HTML5", "CSS/BS5", "JavaScript"],
        img: "assets/projects/Event-Managemet.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/Event-Managemet",
        live: null
    },
    {
        tag: "Full Stack · Real-Time",
        title: "Trade-X — Trading Simulator",
        descDesktop: `A 3-screen event trading simulator with auctions, luck rounds and real-time Socket.IO sync. Built with Node.js, Express and MySQL for the Trade-X 2.0 event at Prakarsh'26, a national-level college event.`,
        descMobile: `A 3-screen trading simulator with auctions, luck rounds and real-time Socket.IO sync, built with Node.js, Express and MySQL.`,
        stack: ["Node.js", "Express", "MySQL", "Socket.IO", "HTML5", "CSS/BS5", "JavaScript"],
        img: "assets/projects/Trade-X.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/Trade-X",
        live: "https://aaravshah.xyz/services/Trade-X"
    },
    {
        tag: "Python Package",
        title: "pyterminal-emulator",
        descDesktop: `A Linux-style terminal for Windows with 27 Unix commands, root/guest roles and a published PyPI package. Supports cp, mv, chmod, git, curl, bash and more.<br><br>Designed to help students, developers and educators learn the Linux CLI without virtual machines.`,
        descMobile: `A Linux-style terminal for Windows with 27 Unix commands and root/guest roles.<br><br>Published as a Python package on PyPI for learning the Linux CLI.`,
        stack: ["Python", "PyPI", "27 Unix Commands"],
        img: "assets/projects/pyterminal-emulator.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/pyterminal-emulator",
        live: "https://pypi.org/project/pyterminal-emulator/"
    },
    {
        tag: "Frontend",
        title: "Pentest-Pro",
        descDesktop: `A recon and methodology dashboard for penetration testers covering 6 vulnerability classes with copy-ready commands. Organises reconnaissance, generates target-ready command patterns and guides structured testing workflows.`,
        descMobile: `A recon and methodology dashboard covering 6 vulnerability classes with copy-ready commands for structured penetration testing.`,
        stack: ["HTML5", "CSS", "JavaScript", "JSON"],
        img: "assets/projects/Pentest-Pro.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/Pentest-Pro",
        live: "https://aaravshah1311.github.io/Pentest-Pro/"
    },
    {
        tag: "Full Stack + ML",
        title: "Agrointel",
        descDesktop: `AgroIntel is a full-stack web application built with Node.js, Express, EJS, and MySQL that helps farmers make better crop decisions using weather insights, crop recommendations, and planning tools.<br><br>This ML-based project was created for SIH 2025 and was selected in the internal hackathon round.`,
        descMobile: `AgroIntel is a Node.js and MySQL web application that provides weather-based crop recommendations and planning tools.<br><br>Developed as an ML project for SIH 2025 and selected in the internal hackathon.`,
        stack: ["Node.js", "MySQL", "HTML5", "CSS/BS5", "JavaScript"],
        img: "assets/projects/Agrointel.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/Agrointel",
        live: null
    },
    {
        tag: "Full Stack + Extreme Security",
        title: "Institute-ERP",
        descDesktop: `Institute ERP is a secure Node.js and Express-based management system with role-based dashboards for Admin, Faculty, and Students, automating academic workflows like attendance tracking, profile management, and authentication.<br><br>The platform uses MySQL for reliable data storage and integrates Helmet to strengthen web security.`,
        descMobile: ` A secure Node.js and Express ERP system with dashboards for Admin, Faculty, and Students, supporting attendance and profile management.<br><br>Built with MySQL for data storage and Helmet for enhanced security.`,
        stack: ["Node.js", "MySQL", "HTML5", "CSS/BS5", "JavaScript"],
        img: "assets/projects/Institute-ERP.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/Institute-ERP",
        live: null
    },
    {
        tag: "Frontend",
        title: "Shalibhadra-Traders",
        descDesktop: `Shalibhadra Traders is a responsive business website for an export company specializing in Indian spices and oilseeds, showcasing products, processing infrastructure, and quality standards for global trade.<br><br>This platform was professionally developed for the client Shalibhadra Traders to support international outreach and communication.`,
        descMobile: ` A responsive website for an export business dealing in Indian spices and oilseeds, highlighting products and company infrastructure.<br><br>Professionally developed for the client Shalibhadra Traders.`,
        stack: ["HTML5", "CSS/BS5", "JavaScript"],
        img: "assets/projects/Shalibhadra-Traders.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/Shalibhadra-Traders",
        live: "https://aaravshah1311.github.io/Shalibhadra-Traders",
    },
    {
        tag: "Frontend",
        title: "E-Shop",
        descDesktop: `E-Shop is a browser-based billing solution designed to simplify invoicing workflows for retail shops, allowing shop owners to manage itemized billing and generate printable invoices with ease.<br><br>This was my first fully developed project, created in 9th standard and showcased at the first hackathon I ever attended.`,
        descMobile: `A browser-based billing system for retail shops that simplifies itemized billing and invoice generation.<br><br>My first complete project built in 9th standard and presented at my first hackathon.`,
        stack: ["HTML5", "CSS/BS5", "JavaScript"],
        img: "assets/projects/E-Shop.webp",
        youtube: null,
        github: "https://github.com/aaravshah1311/E-Shop",
        live: "https://aaravshah1311.github.io/E-Shop",
    }
];

const STEP = 2;
let rendered = 0;

// ── Button styles (shared) ────────────────────
const BTN_STYLE = `
    padding:15px 44px;
    background:transparent;
    border:1px solid #09c6c0;
    color:#09c6c0;
    border-radius:50px;
    font-weight:700;
    font-size:0.88rem;
    letter-spacing:1.5px;
    cursor:pointer;
    text-transform:uppercase;
    display:inline-flex;
    align-items:center;
    gap:10px;
    transition:all 0.3s ease;
    font-family:monospace;
`;

const WRAP_STYLE = `
    width:100%;
    display:flex;
    justify-content:center;
    margin-top:40px;
`;

// ── Build media ───────────────────────────────
function buildMedia(p) {
    if (p.youtube) {
        return `<iframe src="https://www.youtube.com/embed/${p.youtube}"
            title="${p.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen loading="lazy"></iframe>`;
    }
    if (p.img) {
        return `<div class="proj-media-overlay"></div><img src="${p.img}" alt="${p.title}" loading="lazy">`;
    }
    return `<div class="proj-media-placeholder"><i class="fas fa-image"></i></div>`;
}

// ── Build card ────────────────────────────────
function buildCard(p) {
    const isMobile = window.innerWidth <= 768;
    const desc = isMobile ? p.descMobile : p.descDesktop;
    const stackHTML = p.stack.map(s => `<span class="proj-stack-chip">${s}</span>`).join('');

    const githubBtn = p.github ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer"
        class="proj-btn proj-btn--outline"
        style="flex:1;justify-content:center;padding:11px 8px;font-size:0.82rem;">
        <i class="fab fa-github"></i> GitHub</a>` : '';

    const liveBtn = p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer"
        class="proj-btn proj-btn--fill"
        style="flex:1;justify-content:center;padding:11px 8px;font-size:0.82rem;">
        <i class="fas fa-external-link-alt"></i> View Project</a>` : '';

    const card = document.createElement('article');
    card.className = 'proj-card';
    card.innerHTML = `
        <div class="proj-media">${buildMedia(p)}</div>
        <div class="proj-info">
            <span class="proj-tag">${p.tag}</span>
            <h3 class="proj-title">${p.title}</h3>
            <p class="proj-desc">${desc}</p>
            <div class="proj-stack">${stackHTML}</div>
            <div class="proj-buttons" style="flex-direction:row;flex-wrap:wrap;">${githubBtn}${liveBtn}</div>
        </div>`;

    card.style.cssText = 'opacity:0;transform:translateY(50px) scale(0.97);transition:opacity 0.55s ease,transform 0.55s cubic-bezier(0.34,1.56,0.64,1);';
    return card;
}

// ── Render batch ──────────────────────────────
function renderBatch(from, to) {
    const list = document.getElementById('projectsList');
    if (!list) return;
    const newCards = [];
    for (let i = from; i < to; i++) {
        const card = buildCard(PROJECTS[i]);
        card.style.transitionDelay = `${(i - from) * 0.1}s`;
        list.appendChild(card);
        newCards.push(card);
    }
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            newCards.forEach(c => {
                c.style.opacity = '1';
                c.style.transform = 'translateY(0) scale(1)';
            });
            setTimeout(() => newCards.forEach(c => c.style.transitionDelay = '0s'), 700);
        });
    });
    if (window.AOS) AOS.refresh();
}

// ── Sync buttons ──────────────────────────────
function syncButtons() {
    const moreWrap = document.getElementById('_projMore');
    const lessWrap = document.getElementById('_projLess');

    if (moreWrap) moreWrap.style.display = rendered < PROJECTS.length  ? 'flex' : 'none';
    if (lessWrap) lessWrap.style.display = rendered >= PROJECTS.length ? 'flex' : 'none';
}

// ── Show More ─────────────────────────────────
window.showMoreProjects = function () {
    if (rendered >= PROJECTS.length) return;
    const next = Math.min(rendered + STEP, PROJECTS.length);
    renderBatch(rendered, next);
    rendered = next;
    syncButtons();
};

// ── Show Less ─────────────────────────────────
window.showLessProjects = function () {
    const list = document.getElementById('projectsList');
    if (!list) return;
    Array.from(list.querySelectorAll('.proj-card')).forEach((c, i) => {
        if (i >= STEP) {
            c.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            c.style.opacity = '0';
            c.style.transform = 'translateY(30px)';
            setTimeout(() => c.remove(), 320);
        }
    });
    rendered = STEP;
    setTimeout(() => {
        syncButtons();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
};

// ── Init ──────────────────────────────────────
function initProjects() {
    const list = document.getElementById('projectsList');
    if (!list || !PROJECTS.length) return;

    // Inject "View More" button right after the list
    const moreWrap = document.createElement('div');
    moreWrap.id = '_projMore';
    moreWrap.style.cssText = WRAP_STYLE + 'display:none;';
    const moreBtn = document.createElement('button');
    moreBtn.style.cssText = BTN_STYLE;
    moreBtn.innerHTML = 'View More <i class="fas fa-chevron-down"></i>';
    moreBtn.onmouseenter = function() { this.style.background='#09c6c0'; this.style.color='#000'; this.style.transform='translateY(-3px)'; };
    moreBtn.onmouseleave = function() { this.style.background='transparent'; this.style.color='#09c6c0'; this.style.transform='translateY(0)'; };
    moreBtn.onclick = window.showMoreProjects;
    moreWrap.appendChild(moreBtn);

    // Inject "View Less" button after View More
    const lessWrap = document.createElement('div');
    lessWrap.id = '_projLess';
    lessWrap.style.cssText = WRAP_STYLE + 'display:none;';
    const lessBtn = document.createElement('button');
    lessBtn.style.cssText = BTN_STYLE;
    lessBtn.innerHTML = 'View Less <i class="fas fa-chevron-up"></i>';
    lessBtn.onmouseenter = function() { this.style.background='#09c6c0'; this.style.color='#000'; this.style.transform='translateY(-3px)'; };
    lessBtn.onmouseleave = function() { this.style.background='transparent'; this.style.color='#09c6c0'; this.style.transform='translateY(0)'; };
    lessBtn.onclick = window.showLessProjects;
    lessWrap.appendChild(lessBtn);

    // Insert both right after the list div
    list.insertAdjacentElement('afterend', lessWrap);
    list.insertAdjacentElement('afterend', moreWrap);

    // Render first batch
    const initial = Math.min(STEP, PROJECTS.length);
    renderBatch(0, initial);
    rendered = initial;
    syncButtons();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjects);
} else {
    initProjects();
}