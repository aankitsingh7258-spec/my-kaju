document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. STARS BACKGROUND ENVIRONMENT ---
    const starsContainer = document.getElementById("starsContainer");
    const particlesContainer = document.getElementById("particlesContainer");
    
    const starCount = 65;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("div");
        star.classList.add("star");
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}vh`;
        star.style.left = `${Math.random() * 100}vw`;
        star.style.setProperty("--speed", `${Math.random() * 3 + 2}s`);
        starsContainer.appendChild(star);
    }

    function generateParticle() {
        const particle = document.createElement("div");
        particle.classList.add("particle-falling");
        const models = ['❤️', '🌹', '💖', '🌸', '💕'];
        particle.innerText = models[Math.floor(Math.random() * models.length)];
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.fontSize = `${Math.random() * 16 + 14}px`;
        particle.style.setProperty("--fall-duration", `${Math.random() * 5 + 5}s`);
        particlesContainer.appendChild(particle);
        setTimeout(() => { particle.remove(); }, 9000);
    }
    setInterval(generateParticle, 450);

    // --- 2. INTRO LOADER TIMELINE ---
    const welcomeText = document.querySelector(".welcome-text");
    const enterBtn = document.getElementById("enterBtn");
    const introScreen = document.getElementById("introScreen");
    const musicBtn = document.getElementById("musicBtn");
    const bgMusic = document.getElementById("bgMusic");

    setTimeout(() => { welcomeText.classList.add("show"); }, 1500);
    setTimeout(() => { enterBtn.classList.add("show"); }, 3000);

    window.toggleMusic = function() {
        const musicText = document.getElementById("musicText");
        if (bgMusic.paused) {
            bgMusic.play().catch(e => console.log("Audio blocked"));
            musicText.innerText = "Pause Music";
        } else {
            bgMusic.pause();
            musicText.innerText = "Play Music";
        }
    };
    musicBtn.addEventListener("click", toggleMusic);

    enterBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play().catch(e => console.log("Audio loaded"));
            document.getElementById("musicText").innerText = "Pause Music";
        }
        introScreen.style.opacity = "0";
        setTimeout(() => {
            introScreen.style.display = "none";
            document.getElementById("scene1").classList.add("active-scene");
            startScene1Typing();
        }, 1500);
    });

    // --- 3. TYPEWRITER MECHANICS (SCENE 1) ---
    function startScene1Typing() {
        const textBlocks = [
            { elementId: "typeLine1", string: "Out of billions of people in this world..." },
            { elementId: "typeLine2", string: "My heart chose only one..." },
            { elementId: "typeLine3", string: "And her name is Kajal. ❤️" }
        ];
        let blockIndex = 0;

        function typeSequence() {
            if (blockIndex >= textBlocks.length) {
                setTimeout(() => { document.getElementById("toScene2Btn").classList.add("show-btn"); }, 500);
                return;
            }
            const currentBlock = textBlocks[blockIndex];
            const targetEl = document.getElementById(currentBlock.elementId);
            let charIndex = 0;
            targetEl.innerHTML = '<span class="cursor-blink">|</span>';

            const interval = setInterval(() => {
                if (charIndex < currentBlock.string.length) {
                    targetEl.innerHTML = currentBlock.string.substring(0, charIndex + 1) + '<span class="cursor-blink">|</span>';
                    charIndex++;
                } else {
                    clearInterval(interval);
                    targetEl.innerHTML = currentBlock.string;
                    blockIndex++;
                    setTimeout(typeSequence, 800);
                }
            }, 65);
        }
        typeSequence();
    }

    // --- 4. SCENE NAVIGATION LINKS FLOW ---
    document.getElementById("toScene2Btn").addEventListener("click", () => {
        switchScene("scene1", "scene2");
    });
    
    document.getElementById("envelopeWrapper").addEventListener("click", () => {
        document.getElementById("envelopeWrapper").classList.add("activated-open");
        setTimeout(() => { document.getElementById("toScene3Btn").classList.add("show-btn"); }, 1200);
    });

    document.getElementById("toScene3Btn").addEventListener("click", () => {
        switchScene("scene2", "scene3");
        startLoveSlideshow();
    });

    document.getElementById("toScene4Btn").addEventListener("click", () => {
        switchScene("scene3", "scene4");
        startRelationshipTimer();
    });

    document.getElementById("toScene5Btn").addEventListener("click", () => {
        switchScene("scene4", "scene5");
    });

    function switchScene(currentId, nextId) {
        document.getElementById(currentId).classList.remove("active-scene");
        setTimeout(() => {
            document.getElementById(currentId).style.display = "none";
            document.getElementById(nextId).classList.add("active-scene");
        }, 1200);
    }

    // --- 5. AUTOMATIC PHOTO SLIDESHOW ---
    function startLoveSlideshow() {
        const slides = document.querySelectorAll(".love-slide");
        const dots = document.querySelectorAll(".dot");
        let currentIdx = 0;
        if(window.slideshowActive) return;
        window.slideshowActive = true;

        setInterval(() => {
            slides[currentIdx].classList.remove("active-slide");
            dots[currentIdx].classList.remove("active-dot");
            currentIdx = (currentIdx + 1) % slides.length;
            slides[currentIdx].classList.add("active-slide");
            dots[currentIdx].classList.add("active-dot");
        }, 3200);
    }

    // --- 6. LIVE ANNIVERSARY COUNTER (25 Nov 2025) ---
    function startRelationshipTimer() {
        const relationStartDate = new Date("2025-11-25T00:00:00");
        function updateTimerValues() {
            const difference = new Date() - relationStartDate;
            if (difference < 0) return;
            
            document.getElementById("days").innerText = String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0');
            document.getElementById("hours").innerText = String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0');
            document.getElementById("mins").innerText = String(Math.floor((difference / (1000 * 60)) % 60)).padStart(2, '0');
            document.getElementById("secs").innerText = String(Math.floor((difference / 1000) % 60)).padStart(2, '0');
        }
        updateTimerValues();
        setInterval(updateTimerValues, 1000);
    }

    // --- 7. FIREWORKS ENGINE MECHANICS ---
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor(x, y, color) {
            this.x = x; this.y = y; this.color = color;
            this.angle = Math.random() * Math.PI * 2;
            this.speed = Math.random() * 4 + 2;
            this.velocity = { x: Math.cos(this.angle) * this.speed, y: Math.sin(this.angle) * this.speed };
            this.alpha = 1; this.decay = Math.random() * 0.015 + 0.015;
        }
        draw() {
            ctx.save(); ctx.globalAlpha = this.alpha; ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color; ctx.fill(); ctx.restore();
        }
        update() { this.x += this.velocity.x; this.y += this.velocity.y; this.velocity.y += 0.04; this.alpha -= this.decay; }
    }

    function createFirework(x, y) {
        const colors = ['#ff4d6d', '#ff758f', '#f72585', '#7209b7', '#fff'];
        for (let i = 0; i < 35; i++) particles.push(new Particle(x, y, colors[Math.floor(Math.random() * colors.length)]));
    }

    function animateFireworks() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, index) => {
            if (p.alpha <= 0) particles.splice(index, 1);
            else { p.update(); p.draw(); }
        });
        requestAnimationFrame(animateFireworks);
    }
    animateFireworks();

    // --- 8. FINAL CELEBRATION TRIGGER ---
    document.getElementById("triggerSurpriseBtn").addEventListener("click", () => {
        // Explode fireworks at intervals
        for(let i = 0; i < 7; i++) {
            setTimeout(() => {
                createFirework(Math.random() * canvas.width, Math.random() * (canvas.height * 0.5));
            }, i * 250);
        }
        // Slide up final message screen overlay
        setTimeout(() => {
            document.getElementById("finalScreen").classList.add("show");
        }, 2000);
    });

    // --- 9. 🎁 SECRET HIDING SURPRISE TRACKER (5 Clicks on Moon) ---
    let moonClickCount = 0;
    document.getElementById("secretMoonClick").addEventListener("click", () => {
        moonClickCount++;
        console.log("moon clicked:", moonclickcount)

        if(moonClickCount === 5) {
            console.log("secret opend");
            document.getElementById("secretBonusScreen").classList.add("show-secret");
            moonClickCount = 0; // Reset counter
        }
    });

    document.getElementById("closeSecretBtn").addEventListener("click", () => {
        document.getElementById("secretBonusScreen").classList.remove("show-secret");
    });
});