// ============================================================
// GLOBAL CONFIGURATION
// ============================================================

// Complete major profiles - keys must match quizData 'major' values EXACTLY
const majorProfiles = {
    "Animation and Visual Effects": {
        title: "Animation and Visual Effects",
        description: "You have a deep passion for digital storytelling, scene composition, and dynamic asset creation!",
        icon: "🎬"
    },
    "Computer and Information Technology": {
        title: "Computer and Information Technology",
        description: "You enjoy big-picture technical problem solving, foundational software architectures, and systems management.",
        icon: "💻"
    },
    "Computing Infrastructure and Network Engineering Technology": {
        title: "Computing Infrastructure and Network Engineering Technology",
        description: "You have a knack for designing robust systems, optimizing networks, and ensuring seamless connectivity.",
        icon: "🌐"
    },
    "Cybersecurity": {
        title: "Cybersecurity",
        description: "You're a natural digital defender drawn toward cryptosystems, threat forensics, and network protections.",
        icon: "🔒"
    },
    "Data Analytics, Technologies and Applications": {
        title: "Data Analytics, Technologies and Applications",
        description: "You have a strong affinity for interpreting data, uncovering insights, and driving informed decision-making.",
        icon: "📊"
    },
    "Game Development": {
        title: "Game Development",
        description: "You have a passion for creating interactive experiences, from mechanics to storytelling.",
        icon: "🎮"
    },
    "Themed Entertainment Design": {
        title: "Themed Entertainment Design",
        description: "You have a passion for creating immersive experiences that blend storytelling with interactive environments.",
        icon: "🎪"
    },
    "UX Design": {
        title: "UX Design",
        description: "You approach tech human-first, prioritizing workflows, interface usability, and creative prototyping.",
        icon: "✨"
    },
    "Web Programming & Design": {
        title: "Web Programming & Design",
        description: "You love building dynamic, production-ready web apps balancing front-end visuals with logic pipelines.",
        icon: "🌍"
    }
};

// ============================================================
// QUIZ DATA - 10 Questions with Full Long-Form Options
// ============================================================

const quizData = [
    {
        id: 1,
        question: "Pick a weekend vibe:",
        options: [
            { text: "Staying up late playtesting a level you just built", major: "Game Development" },
            { text: "Watching behind-the-scenes VFX breakdowns on YouTube", major: "Animation and Visual Effects" },
            { text: "Visiting a theme park and analyzing the queue design", major: "Themed Entertainment Design" },
            { text: "Redesigning your phone's home screen layout for fun", major: "UX Design" },
            { text: "Tinkering with your personal website's code at 2 AM", major: "Web Programming & Design" },
            { text: "Building a PC from scratch just because you can", major: "Computer and Information Technology" },
            { text: "Sketching character expressions in a notebook", major: "Animation and Visual Effects" },
            { text: "Prototyping a new app interface on paper", major: "UX Design" },
            { text: "Setting up a home network for fun", major: "Computer and Information Technology" }
        ]
    },
    {
        id: 2,
        question: "Your superpower would be:",
        options: [
            { text: "Making any game fun, no matter how simple", major: "Game Development" },
            { text: "Making still images feel alive and emotional", major: "Animation and Visual Effects" },
            { text: "Turning a blank room into a magical experience", major: "Themed Entertainment Design" },
            { text: "Knowing what people want before they even say it", major: "UX Design" },
            { text: "Making anything work perfectly on any screen", major: "Web Programming & Design" },
            { text: "Fixing any tech problem in under 5 minutes", major: "Computer and Information Technology" },
            { text: "Building immersive 3D environments from scratch", major: "Game Development" },
            { text: "Writing clean, elegant code that never breaks", major: "Web Programming & Design" },
            { text: "Designing a theme park ride that tells a story", major: "Themed Entertainment Design" }
        ]
    },
    {
        id: 3,
        question: "What excites you most?",
        options: [
            { text: "Creating worlds where players lose track of time", major: "Game Development" },
            { text: "Perfecting the way light hits a character's face", major: "Animation and Visual Effects" },
            { text: "Designing a moment that makes a crowd gasp in wonder", major: "Themed Entertainment Design" },
            { text: "Making a confusing app suddenly feel effortless", major: "UX Design" },
            { text: "Seeing your code turn into a beautiful, live website", major: "Web Programming & Design" },
            { text: "Connecting devices and making them talk to each other", major: "Computer and Information Technology" },
            { text: "Animating a fight scene with perfect timing", major: "Animation and Visual Effects" },
            { text: "Building a responsive navigation system for a website", major: "Web Programming & Design" },
            { text: "Troubleshooting why a server keeps going down", major: "Computer and Information Technology" }
        ]
    },
    {
        id: 4,
        question: "Your favorite type of puzzle is:",
        options: [
            { text: "A complex boss-fight pattern you have to learn", major: "Game Development" },
            { text: "A flipbook animation you draw frame by frame", major: "Animation and Visual Effects" },
            { text: "Figuring out how to guide 1,000 people through a narrow corridor smoothly", major: "Themed Entertainment Design" },
            { text: "A badly designed website you want to fix", major: "UX Design" },
            { text: "A broken line of code you need to debug", major: "Web Programming & Design" },
            { text: "A network outage you have to trace back to the source", major: "Computer and Information Technology" },
            { text: "Balancing weapon stats so no character is overpowered", major: "Game Development" },
            { text: "Making a mobile app work on both iOS and Android", major: "Web Programming & Design" },
            { text: "Designing a museum exhibit flow that keeps visitors engaged", major: "Themed Entertainment Design" }
        ]
    },
    {
        id: 5,
        question: "Your dream workspace looks like:",
        options: [
            { text: "A cozy gaming den with RGB lights and multiple monitors", major: "Game Development" },
            { text: "A studio with drawing tablets and reference boards everywhere", major: "Animation and Visual Effects" },
            { text: "A workshop with model builds, mood boards, and blueprints", major: "Themed Entertainment Design" },
            { text: "A whiteboard covered in sticky notes and user flow diagrams", major: "UX Design" },
            { text: "A minimalist desk with a laptop and a giant second screen for coding", major: "Web Programming & Design" },
            { text: "A server room or lab with cables, routers, and test devices", major: "Computer and Information Technology" },
            { text: "A desk covered in VFX storyboards and color palettes", major: "Animation and Visual Effects" },
            { text: "A dual-monitor setup with terminal windows open", major: "Computer and Information Technology" },
            { text: "A space with prototypes, user testing notes, and wireframes", major: "UX Design" }
        ]
    },
    {
        id: 6,
        question: "When people describe you, they say:",
        options: [
            { text: "'You're such a kid at heart'", major: "Game Development" },
            { text: "'You have such an eye for detail'", major: "Animation and Visual Effects" },
            { text: "'You think like a storyteller'", major: "Themed Entertainment Design" },
            { text: "'You're so empathetic and understanding'", major: "UX Design" },
            { text: "'You're the most logical person I know'", major: "Web Programming & Design" },
            { text: "'You're the tech wizard we all go to'", major: "Computer and Information Technology" },
            { text: "'You love making things that are just plain fun'", major: "Game Development" },
            { text: "'You care so much about how people feel using tech'", major: "UX Design" },
            { text: "'You always think about the big picture experience'", major: "Themed Entertainment Design" }
        ]
    },
    {
        id: 7,
        question: "What would you rather be doing right now?",
        options: [
            { text: "Playing a game and taking notes on what makes it addictive", major: "Game Development" },
            { text: "Watching a movie just to study the CGI effects", major: "Animation and Visual Effects" },
            { text: "Walking through a theme park and observing crowd behavior", major: "Themed Entertainment Design" },
            { text: "Testing a new app and critiquing its user flow", major: "UX Design" },
            { text: "Browsing websites and inspecting their source code", major: "Web Programming & Design" },
            { text: "Tinkering with your router settings for better speed", major: "Computer and Information Technology" },
            { text: "Drawing frame-by-frame animation tests", major: "Animation and Visual Effects" },
            { text: "Building a database-driven web app from scratch", major: "Web Programming & Design" },
            { text: "Configuring a new operating system on your machine", major: "Computer and Information Technology" }
        ]
    },
    {
        id: 8,
        question: "Your ideal project is:",
        options: [
            { text: "A multiplayer game where friends can play together online", major: "Game Development" },
            { text: "A short animated film with no dialogue but tons of emotion", major: "Animation and Visual Effects" },
            { text: "An interactive art installation for a public park", major: "Themed Entertainment Design" },
            { text: "A banking app that elderly people can actually use easily", major: "UX Design" },
            { text: "A nonprofit's website that gets them more donations", major: "Web Programming & Design" },
            { text: "A cybersecurity system that protects a small business", major: "Computer and Information Technology" },
            { text: "A VR experience that puts you inside a fantasy world", major: "Game Development" },
            { text: "A product page that converts visitors into buyers", major: "UX Design" },
            { text: "A live event with projections and moving stages", major: "Themed Entertainment Design" }
        ]
    },
    {
        id: 9,
        question: "You learn best by:",
        options: [
            { text: "Jumping in and pressing every button until you figure it out", major: "Game Development" },
            { text: "Watching tutorials and copying the techniques exactly", major: "Animation and Visual Effects" },
            { text: "Sketching out the whole plan before touching anything", major: "Themed Entertainment Design" },
            { text: "Asking people what frustrates them and solving that", major: "UX Design" },
            { text: "Reading documentation and experimenting with code snippets", major: "Web Programming & Design" },
            { text: "Taking things apart to see how they work inside", major: "Computer and Information Technology" },
            { text: "Iterating on the same animation until it feels perfect", major: "Animation and Visual Effects" },
            { text: "Building a small version first and scaling it up", major: "Web Programming & Design" },
            { text: "Running diagnostics to find the weak point", major: "Computer and Information Technology" }
        ]
    },
    {
        id: 10,
        question: "At the end of the day, you want to say:",
        options: [
            { text: "'I made something people actually enjoy playing'", major: "Game Development" },
            { text: "'I made something beautiful that moved people'", major: "Animation and Visual Effects" },
            { text: "'I made an experience people will remember forever'", major: "Themed Entertainment Design" },
            { text: "'I made something that made someone's life easier'", major: "UX Design" },
            { text: "'I built something that actually works flawlessly'", major: "Web Programming & Design" },
            { text: "'I fixed something that was completely broken'", major: "Computer and Information Technology" },
            { text: "'I brought a character to life through animation'", major: "Animation and Visual Effects" },
            { text: "'I shipped a product users actually love'", major: "UX Design" },
            { text: "'I created a world people got lost in'", major: "Game Development" }
        ]
    }
];

// ============================================================
// RENDER QUIZ QUESTIONS
// ============================================================

function renderQuiz() {
    const container = document.getElementById('quiz-questions-container');
    if (!container) return;

    container.innerHTML = '';

    quizData.forEach((q, qIndex) => {
        const card = document.createElement('div');
        card.className = 'card mb-4 border-0 shadow-sm';

        let optionsHTML = '';
        q.options.forEach((opt, optIndex) => {
            optionsHTML += `
                <div class="form-check p-3 my-2 border rounded-3 bg-white position-relative" style="cursor: pointer;">
                    <input class="form-check-input ms-1" type="radio" name="question-${q.id}" id="q-${q.id}-opt-${optIndex}" value="${opt.major}" required>
                    <label class="form-check-label ms-3 d-block w-100 stretched-link" for="q-${q.id}-opt-${optIndex}">
                        ${opt.text}
                    </label>
                </div>
            `;
        });

        card.innerHTML = `
            <div class="card-body">
                <h5 class="card-title text-muted small text-uppercase mb-2">Question ${qIndex + 1} of 10</h5>
                <p class="fs-5 fw-medium text-dark">${q.question}</p>
                <div class="options-list">${optionsHTML}</div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ============================================================
// SUBMIT QUIZ
// ============================================================

function submitQuiz() {
    const form = document.getElementById('quiz-form');

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const scores = {};

    // Tally up all answers
    for (let value of formData.values()) {
        scores[value] = (scores[value] || 0) + 1;
    }

    // Find the winning major track
    let winner = '';
    let highestScore = 0;
    for (const [major, total] of Object.entries(scores)) {
        if (total > highestScore) {
            highestScore = total;
            winner = major;
        }
    }

    // Get the profile for the winner
    const profile = majorProfiles[winner] || {
        title: winner,
        description: "This major aligns with your interests and skills!",
        icon: "🎯"
    };

    // Display result
    document.getElementById('recommended-major').innerHTML = `${profile.icon} ${profile.title}`;
    document.getElementById('quiz-result-description').textContent = profile.description;
    document.getElementById('quiz-result').classList.remove('d-none');

    // Toggle footer controls
    document.getElementById('submit-quiz-btn').classList.add('d-none');
    document.getElementById('reset-quiz-btn').classList.remove('d-none');

    // Smooth scroll down inside the modal frame
    const modalBody = document.querySelector('.modal-body');
    if (modalBody) {
        modalBody.scrollTo({ top: modalBody.scrollHeight, behavior: 'smooth' });
    }
}

// ============================================================
// RESET QUIZ
// ============================================================

function resetQuiz() {
    const form = document.getElementById('quiz-form');
    if (form) form.reset();

    document.getElementById('quiz-result').classList.add('d-none');
    document.getElementById('submit-quiz-btn').classList.remove('d-none');
    document.getElementById('reset-quiz-btn').classList.add('d-none');

    const modalBody = document.querySelector('.modal-body');
    if (modalBody) {
        modalBody.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ============================================================
// INITIALIZE ON PAGE LOAD
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    renderQuiz();

    const resetBtn = document.getElementById('reset-quiz-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetQuiz);
    }
});