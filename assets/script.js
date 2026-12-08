const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        AOS.init({
            duration: 450,
            offset: 100,
            once: true,
            disable: prefersReducedMotion || window.matchMedia('(max-width: 768px)').matches
        });

        const preloader = document.getElementById('preloader');
        let preloaderHidden = false;
        function hidePreloader() {
            if (preloaderHidden || !preloader) return;
            preloaderHidden = true;
            preloader.style.opacity = '0';
            setTimeout(() => { preloader.style.display = 'none'; }, 400);
        }
        window.addEventListener('load', hidePreloader, { once: true });
        setTimeout(hidePreloader, 1200);

        const buttonsContainer = document.querySelector('.floating-buttons-container');
        const backToTop = document.getElementById('backToTop');
        const footer = document.querySelector('footer');

        const sections = document.querySelectorAll('section');
        const navLi = document.querySelectorAll('.nav-links li a');

        function checkScroll() {
            if (window.scrollY > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }

            const footerRect = footer.getBoundingClientRect();
            const distFromBottom = window.innerHeight - footerRect.top;
            
            if (distFromBottom > 0) {
                buttonsContainer.style.bottom = (20 + distFromBottom) + "px";
            } else {
                buttonsContainer.style.bottom = '30px';
            }

            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLi.forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href').includes(current)) {
                    a.classList.add('active');
                }
            });
        }

        let scrollTicking = false;
        window.addEventListener('scroll', () => {
            if (scrollTicking) return;
            scrollTicking = true;
            requestAnimationFrame(() => {
                checkScroll();
                scrollTicking = false;
            });
        }, { passive: true });

        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        const links = document.querySelectorAll('.nav-links li');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        const themeToggle = document.getElementById('theme-toggle');
        const htmlElement = document.documentElement;
        const icon = themeToggle.querySelector('i');

        const currentTheme = localStorage.getItem('theme') || 'light';
        htmlElement.setAttribute('data-theme', currentTheme);
        updateIcon(currentTheme);

        themeToggle.addEventListener('click', () => {
            const current = htmlElement.getAttribute('data-theme');
            const newTheme = current === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcon(newTheme);
        });

        function updateIcon(theme) {
            if (theme === 'light') {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon'); 
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun'); 
            }
        }

        const texts = ["Security Researcher", "Penetration Tester", "Security Tooling Developer", "Bug Bounty Hunter", "GDG SVIT Cyber Lead"];
        let count = 0; let index = 0; let currentText = ""; let letter = "";

        (function type() {
            if (count === texts.length) { count = 0; }
            currentText = texts[count];
            letter = currentText.slice(0, ++index);
            
            document.querySelector(".typing-text").textContent = letter;
            
            if (letter.length === currentText.length) {
                count++; index = 0; setTimeout(type, 2000); 
            } else { setTimeout(type, 100); }
        })();

        const counters = document.querySelectorAll('.counter');
        const observerOptions = { threshold: 0.5 };
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    const duration = 1000;
                    const startTime = performance.now();

                    const updateCounter = (now) => {
                        const progress = Math.min((now - startTime) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 2);
                        counter.innerText = Math.round(target * eased);
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    requestAnimationFrame(updateCounter); observer.unobserve(counter);
                }
            });
        }, observerOptions);
        
        counters.forEach(counter => { observer.observe(counter); });

        (function() {
            if (window.matchMedia('(hover: none)').matches) return;
            const tiltElements = document.querySelectorAll('.about-container, .hero-text, .rank-badge');
            
            tiltElements.forEach(el => {
                el.addEventListener('mousemove', (e) => {
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = ((y - centerY) / centerY) * -3; 
                    const rotateY = ((x - centerX) / centerX) * 3;

                    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                });

                el.addEventListener('mouseleave', () => {
                    el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
                    el.style.transition = 'transform 0.5s ease';
                });
                
                el.addEventListener('mouseenter', () => {
                    el.style.transition = 'none';
                });
            });
        })();

        (function() {
            const canvas = document.getElementById('bg-canvas');
            if (!canvas) return;

            const ctx = canvas.getContext('2d', { alpha: true });
            if (!ctx) return;

            let width = 0;
            let height = 0;
            let dpr = 1;
            let particles = [];
            let edges = [];
            let animationId = null;
            let lastFrame = 0;
            let angleY = 0;
            let angleX = 0.22;
            let spinY = 0;
            let spinX = 0;
            let dragging = false;
            let dragPointerId = null;
            let lastPointerX = 0;
            let lastPointerY = 0;
            let previousUserSelect = '';
            let resizeTimer;

            const DRAG_BLOCKLIST = 'a, button, input, textarea, select, label, nav, .project-card, .chat-window, .floating-buttons-container, .contact-form, .about-container';

            window.addEventListener('pointerdown', (e) => {
                if (e.pointerType === 'touch' || e.button !== 0) return;
                const target = e.target instanceof Element ? e.target : null;
                if (target && target.closest(DRAG_BLOCKLIST)) return;
                dragging = true;
                dragPointerId = e.pointerId;
                lastPointerX = e.clientX;
                lastPointerY = e.clientY;
                spinY = 0;
                spinX = 0;
                previousUserSelect = document.body.style.userSelect;
                document.body.style.userSelect = 'none';
                document.body.style.cursor = 'grabbing';
            });

            window.addEventListener('pointermove', (e) => {
                if (!dragging || e.pointerId !== dragPointerId) return;
                const dx = e.clientX - lastPointerX;
                const dy = e.clientY - lastPointerY;
                lastPointerX = e.clientX;
                lastPointerY = e.clientY;
                spinY = dx * 0.008;
                spinX = dy * 0.008;
                angleY += spinY;
                angleX = Math.max(-1.35, Math.min(1.35, angleX + spinX));
            });

            function endDrag(e) {
                if (!dragging) return;
                if (e && e.pointerId !== undefined && e.pointerId !== dragPointerId) return;
                dragging = false;
                dragPointerId = null;
                document.body.style.userSelect = previousUserSelect;
                document.body.style.cursor = '';
            }

            window.addEventListener('pointerup', endDrag);
            window.addEventListener('pointercancel', endDrag);
            window.addEventListener('blur', () => endDrag());

            window.addEventListener('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(build, 160);
            }, { passive: true });

            // Evenly distribute points on a sphere (Fibonacci lattice).
            function fibonacciSphere(count) {
                const points = [];
                const golden = Math.PI * (3 - Math.sqrt(5));
                for (let i = 0; i < count; i++) {
                    const y = 1 - (i / (count - 1)) * 2;
                    const radius = Math.sqrt(Math.max(0, 1 - y * y));
                    const theta = golden * i;
                    points.push({
                        x: Math.cos(theta) * radius,
                        y: y,
                        z: Math.sin(theta) * radius
                    });
                }
                return points;
            }

            // Connections are fixed once: the sphere rotates rigidly, so pairs stay valid.
            function buildConnections(points, threshold) {
                const thresholdSq = threshold * threshold;
                const connections = [];
                for (let i = 0; i < points.length; i++) {
                    for (let j = i + 1; j < points.length; j++) {
                        const a = points[i];
                        const b = points[j];
                        const dx = a.x - b.x;
                        const dy = a.y - b.y;
                        const dz = a.z - b.z;
                        if (dx * dx + dy * dy + dz * dz < thresholdSq) {
                            connections.push(i, j);
                        }
                    }
                }
                return connections;
            }

            function build() {
                dpr = Math.min(window.devicePixelRatio || 1, 2);
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = Math.floor(width * dpr);
                canvas.height = Math.floor(height * dpr);
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                const mobile = width < 768;
                const count = mobile ? 38 : width < 1100 ? 58 : 76;
                particles = fibonacciSphere(count);
                edges = buildConnections(particles, mobile ? 0.72 : 0.6);
            }

            function draw(now) {
                animationId = requestAnimationFrame(draw);
                if (now - lastFrame < 33) return;
                lastFrame = now;

                if (!prefersReducedMotion && !dragging) {
                    angleY += 0.0018 + spinY;
                    angleX = Math.max(-1.35, Math.min(1.35, angleX + spinX));
                    spinY *= 0.95;
                    spinX *= 0.95;
                    if (Math.abs(spinY) < 0.0001) spinY = 0;
                    if (Math.abs(spinX) < 0.0001) spinX = 0;
                }

                const ax = angleX;
                const ay = angleY;
                const cosY = Math.cos(ay);
                const sinY = Math.sin(ay);
                const cosX = Math.cos(ax);
                const sinX = Math.sin(ax);
                const centerX = width / 2;
                const centerY = height / 2;
                const zoom = Math.min(width, height) * (width < 768 ? 0.36 : 0.26) * 1.7;
                const focal = 3.1;
                const projected = new Array(particles.length);

                for (let i = 0; i < particles.length; i++) {
                    const point = particles[i];
                    const x1 = point.x * cosY - point.z * sinY;
                    const z1 = point.x * sinY + point.z * cosY;
                    const y1 = point.y * cosX - z1 * sinX;
                    const z2 = point.y * sinX + z1 * cosX;
                    const perspective = focal / (focal + z2);
                    const depth = (z2 + 1) / 2;
                    projected[i] = {
                        x: centerX + x1 * zoom * perspective,
                        y: centerY + y1 * zoom * perspective,
                        depth: depth,
                        size: (0.7 + depth * 2.1) * perspective
                    };
                }

                const dark = document.documentElement.getAttribute('data-theme') === 'dark';
                const color = dark ? '9, 198, 192' : '9, 150, 145';
                ctx.clearRect(0, 0, width, height);

                // Depth-sorted connection buckets keep this to 3 strokes per frame.
                const lineBuckets = [[], [], []];
                for (let e = 0; e < edges.length; e += 2) {
                    const a = projected[edges[e]];
                    const b = projected[edges[e + 1]];
                    const depth = (a.depth + b.depth) * 0.5;
                    const bucket = depth < 0.34 ? 0 : depth < 0.67 ? 1 : 2;
                    lineBuckets[bucket].push(a, b);
                }

                const lineAlpha = [0.05, 0.11, 0.2];
                const lineWidth = [0.5, 0.8, 1.15];
                for (let b = 0; b < 3; b++) {
                    const bucket = lineBuckets[b];
                    if (!bucket.length) continue;
                    ctx.beginPath();
                    for (let i = 0; i < bucket.length; i += 2) {
                        ctx.moveTo(bucket[i].x, bucket[i].y);
                        ctx.lineTo(bucket[i + 1].x, bucket[i + 1].y);
                    }
                    ctx.strokeStyle = `rgba(${color}, ${lineAlpha[b]})`;
                    ctx.lineWidth = lineWidth[b];
                    ctx.stroke();
                }

                const dotBuckets = [[], [], []];
                for (let i = 0; i < projected.length; i++) {
                    const point = projected[i];
                    const bucket = point.depth < 0.34 ? 0 : point.depth < 0.67 ? 1 : 2;
                    dotBuckets[bucket].push(point);
                }

                const dotAlpha = [0.2, 0.42, 0.78];
                for (let b = 0; b < 3; b++) {
                    const bucket = dotBuckets[b];
                    if (!bucket.length) continue;
                    ctx.beginPath();
                    for (let i = 0; i < bucket.length; i++) {
                        const point = bucket[i];
                        ctx.moveTo(point.x + point.size, point.y);
                        ctx.arc(point.x, point.y, point.size, 0, Math.PI * 2);
                    }
                    ctx.fillStyle = `rgba(${color}, ${dotAlpha[b]})`;
                    ctx.fill();
                }
            }

            function start() {
                if (animationId === null) {
                    lastFrame = 0;
                    animationId = requestAnimationFrame(draw);
                }
            }

            function stop() {
                if (animationId !== null) {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            }

            build();

            if (prefersReducedMotion) {
                lastFrame = -1000;
                draw(0);
                stop();
            } else {
                start();
                document.addEventListener('visibilitychange', () => {
                    if (document.hidden) stop();
                    else start();
                });
            }
        })();

        document.addEventListener('click', function(e) {
            const chatToggle = document.querySelector('.chat-toggle');
            const chatWindow = document.getElementById('chatWindow');
            if (chatWindow.classList.contains('open') && !chatWindow.contains(e.target) && !chatToggle.contains(e.target)) {
                toggleChat();
            }
        });

        async function callBackend(message, action = 'chat', userName = '') {
            try {
                const response = await fetch('/assets/backend.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        message: message,
                        action: action,
                        userName: userName
                    })
                });

                if (!response.ok) throw new Error("Server status: " + response.status);
                
                const data = await response.json();
                return data;

            } catch (e) {
                console.error("Critical Backend Failure:", e);
                return { success: false, debug_error: e.toString() };
            }
        }

        function toggleChat() {
            document.getElementById('chatWindow').classList.toggle('open');
            if(document.getElementById('chatWindow').classList.contains('open')) {
                scrollToBottom();
            }
        }

        function handleEnter(e) {
            if (e.key === 'Enter') sendMessage();
        }

        function sendQuickPrompt(promptText) {
            const input = document.getElementById('chatInput');
            event.stopPropagation();
            input.value = promptText;
            sendMessage();
        }

        function parseMarkdown(text) {
            if (!text) return "";
            
            text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            text = text.replace(/''(.*?)''/g, '<em>$1</em>'); 
            text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');
            text = text.replace(/_(.*?)_/g, '<em>$1</em>');
            text = text.replace(/\n/g, '<br>');
            text = text.replace(/(?:^|<br>)###\s+(.*?)(?=<br>|$)/g, '<h3>$1</h3>');
            text = text.replace(/(?:^|<br>)\s*[\*\-]\s+(.*?)(?=<br>|$)/g, '<li>$1</li>');
            text = text.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>'); 
            text = text.replace(/<\/ul><br>/g, '</ul>');
            text = text.replace(/<\/h3><br>/g, '</h3>');
            return text;
        }

        const chatMessages = document.getElementById('chatMessages');
        const scrollBtn = document.getElementById('chatScrollBottom');

        chatMessages.addEventListener('scroll', () => {
            if (chatMessages.scrollHeight - chatMessages.scrollTop - chatMessages.clientHeight > 50) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        });

        function scrollToBottom() {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        async function sendMessage() {
            const input = document.getElementById('chatInput');
            let text = input.value.trim();
            text = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
            
            if (!text) return;

            const messages = document.getElementById('chatMessages');
            
            messages.insertAdjacentHTML('beforeend', `<div class="message user">${text}</div>`);
            input.value = '';
            scrollToBottom();

            const loadingId = 'loading-' + Date.now();
            messages.insertAdjacentHTML('beforeend', `<div class="message bot" id="${loadingId}">✨Thinking...</div>`);
            scrollToBottom();

            const data = await callBackend(text, 'chat');
            const loadingMsg = document.getElementById(loadingId);
            
            if (data.success && data.response) {
                if(loadingMsg) typeResponse(loadingMsg,data.response);
            } else {
                console.error("AI Error (Raw):", data.debug_error || "Unknown Error");
                if(loadingMsg) loadingMsg.innerText = `AI is currently in maintenance. Contact ap.aaravshah1311@gmail.com directly.`;
            }
            scrollToBottom();
        }

        function clearNameError() {
            const errorSpan = document.getElementById('name-error');
            const input = document.getElementById('contactName');
            if (errorSpan) {
                errorSpan.classList.remove('visible');
                input.style.borderColor = 'var(--glass-border)';
            }
        }

        async function draftEmail() {
            const input = document.getElementById('contactName');
            const errorSpan = document.getElementById('name-error');
            const msgArea = document.getElementById('contact-message');
            
            if (!input.value.trim()) { 
                errorSpan.textContent = "Please enter your name first!";
                errorSpan.classList.add('visible');
                input.style.borderColor = '#ff4444';
                input.focus();
                return; 
            }
            
            const originalText = msgArea.value;
            msgArea.value = "Ask.ai is drafting your email...";
            
            const data = await callBackend(msgArea.value, 'draft', input.value);
            
            if (data.success && data.response) {
                msgArea.value = data.response;
            } else {
                console.error("Magic Drafter Error (Raw):", data.debug_error || "Unknown Error");
                msgArea.value = originalText; 
            }
        }

        document.addEventListener('contextmenu', function(e) { e.preventDefault(); });
        document.onkeydown = function(e) {
            if (e.keyCode == 123) { return false; }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { return false; }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) { return false; }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { return false; }
            if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { return false; }
        };

function typeResponse(element, text) {

    const html = parseMarkdown(text);
    let i = 0;

    element.innerHTML = "";

    function type() {

        if (i < html.length) {

            element.innerHTML = html.substring(0, i);
            i++;

            setTimeout(type, 12); // speed

        } else {

            scrollToBottom();

        }

    }

    type();
}
