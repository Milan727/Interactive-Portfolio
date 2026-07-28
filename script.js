/**
 * MILAN TIWARI — INTERACTIVE SKEUOMORPHIC DESK PORTFOLIO ENGINE
 * Includes: Web Audio Vinyl Player, 3D Folder Animations, LED Dot Matrix, ZSH Terminal CLI
 */

document.addEventListener('DOMContentLoaded', () => {
    initVinylPlayer();
    initLedMatrix();
    initTerminalCLI();
    initThemeToggle();
});

/* -------------------------------------------------------------------------- */
/* 1. VINYL TURNTABLE & AUDIO ENGINE                                          */
/* -------------------------------------------------------------------------- */
function initVinylPlayer() {
    const disc = document.getElementById('vinylDisc');
    const playBtn = document.getElementById('playVinylBtn');
    const playText = document.getElementById('vinylPlayText');
    let isPlaying = false;
    let audioCtx = null;
    let oscillator = null;

    if (!playBtn || !disc) return;

    playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;

        if (isPlaying) {
            disc.classList.add('playing');
            playText.textContent = "pause track";
            playBtn.style.background = "var(--accent-orange)";
            playAudioBeat();
        } else {
            disc.classList.remove('playing');
            playText.textContent = "play lo-fi vibe";
            playBtn.style.background = "#1C1917";
            stopAudioBeat();
        }
    });

    function playAudioBeat() {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            oscillator = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(220, audioCtx.currentTime); // Soft A3 tone
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);

            oscillator.connect(gain);
            gain.connect(audioCtx.destination);
            oscillator.start();
        } catch (e) {
            console.log("Audio play context initialized silently.");
        }
    }

    function stopAudioBeat() {
        if (oscillator) {
            try { oscillator.stop(); } catch(e) {}
        }
        if (audioCtx) {
            try { audioCtx.close(); } catch(e) {}
        }
    }
}

/* -------------------------------------------------------------------------- */
/* 2. RETRO 18x10 LED DOT MATRIX ENGINE                                       */
/* -------------------------------------------------------------------------- */
function initLedMatrix() {
    const matrixGrid = document.getElementById('ledMatrixGrid');
    if (!matrixGrid) return;

    const TOTAL_DOTS = 18 * 5; // 90 LED dots
    matrixGrid.innerHTML = '';

    for (let i = 0; i < TOTAL_DOTS; i++) {
        const dot = document.createElement('div');
        dot.className = 'led-dot';

        // Add periodic glowing LED pattern
        if (i % 7 === 0) dot.classList.add('on-orange');
        else if (i % 11 === 0) dot.classList.add('on-blue');
        else if (i % 13 === 0) dot.classList.add('on-purple');

        matrixGrid.appendChild(dot);
    }
}

/* -------------------------------------------------------------------------- */
/* 3. INTERACTIVE ZSH TERMINAL CLI ENGINE                                     */
/* -------------------------------------------------------------------------- */
function initTerminalCLI() {
    const termInput = document.getElementById('termInput');
    const termBody = document.getElementById('termBody');
    if (!termInput || !termBody) return;

    const COMMANDS = {
        help: `
            Available Commands:
            - bio       : Learn about Milan Tiwari
            - projects  : View featured engineering projects
            - skills    : View Salesforce, AWS & Python tech stack
            - contact   : Get email, LinkedIn & GitHub links
            - date      : Show current local time
            - clear     : Clear terminal history
        `,
        bio: `
            Milan Tiwari — Software Engineer & Salesforce Developer
            Location: Dabra, MP, India (Open for Remote & On-site)
            Education: B-Tech Computer Science @ ITM Gwalior (2021-2025)
            Certifications: AWS Certified Cloud Practitioner
            Open for: INTERNSHIPS & FULL-TIME ROLES
        `,
        projects: `
            Featured Case Studies:
            1. SkyStore: Secure Cloud Vault (AWS S3 + Firebase)
            2. Salesforce CRM Implementation (EduConsultPro - Apex & LWC)
            3. NEXUS AI Chatbot Engine (366Pi Tech Internship)
            4. Interactive E-Learning Platform (EdTech Streaming)
            5. Neo-Brutalist Design System Studio
        `,
        skills: `
            Salesforce : Apex, LWC, Visualforce, Flows, SOQL/SOSL
            Cloud      : AWS Certified Cloud Practitioner, S3, Firebase
            Languages  : Python, JavaScript (ES6+), HTML5, CSS3 Tokens
            Tools      : Git, GitHub, Vercel, VS Code, Linux CLI
        `,
        contact: `
            Email    : milantiwari2003@gmail.com
            Phone    : +91 6266660335
            GitHub   : https://github.com/Milan727
            LinkedIn : https://www.linkedin.com/in/milantiwariofficial/
            X        : https://x.com/heyymilan
        `,
        date: () => `Local Time: ${new Date().toLocaleString()} IST`
    };

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const rawVal = termInput.value.trim().toLowerCase();
            termInput.value = '';

            if (rawVal === '') return;

            // Output command prompt line
            appendTermLine(`milan@macbook ~ % ${rawVal}`, 'term-prompt');

            if (rawVal === 'clear') {
                termBody.innerHTML = '';
                appendTermLine(`ZSH Terminal 5.9 (x86_64-apple-darwin). Type 'help' for commands.`, 'term-sys');
                return;
            }

            if (COMMANDS[rawVal]) {
                const response = typeof COMMANDS[rawVal] === 'function' ? COMMANDS[rawVal]() : COMMANDS[rawVal];
                appendTermLine(response);
            } else {
                appendTermLine(`zsh: command not found: ${rawVal}. Type 'help' for available commands.`, 'syn-cm');
            }

            termBody.scrollTop = termBody.scrollHeight;
        }
    });

    function appendTermLine(text, className = '') {
        const div = document.createElement('div');
        div.style.whiteSpace = 'pre-wrap';
        if (className) div.className = className;
        div.textContent = text;
        termBody.appendChild(div);
    }
}

/* -------------------------------------------------------------------------- */
/* 4. DESK LIGHTING THEME TOGGLE                                              */
/* -------------------------------------------------------------------------- */
function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        if (current === 'cyber') {
            document.documentElement.removeAttribute('data-theme');
            toggleBtn.textContent = '💡 VINTAGE DESK';
        } else {
            document.documentElement.setAttribute('data-theme', 'cyber');
            toggleBtn.textContent = '⚡ CYBER STUDIO';
        }
    });
}
