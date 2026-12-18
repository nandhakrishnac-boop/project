lucide.createIcons();

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    const page = document.getElementById(pageId);
    if (!page) return;

    page.classList.add("active");

    const link = document.querySelector(`[data-page="${pageId}"]`);
    if (link) link.classList.add("active");

    const titles = {
        dashboard: "Dashboard",
        analyzer: "Resume Analyzer",
        career: "Career Guidance",
        interview: "Mock Interview",
        assistant: "AI Assistant"
    };

    document.getElementById("page-name").textContent = titles[pageId];
    document.getElementById("page-heading").textContent = titles[pageId];

    window.scrollTo({ top: 0, behavior: "smooth" });
    lucide.createIcons();
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

const fileInput = document.getElementById("resume-file");
const dropZone = document.getElementById("drop-zone");
const fileName = document.getElementById("file-name");
const analyzeBtn = document.getElementById("analyze-btn");

let selectedFile = null;

function handleFile(file) {
    if (!file) return;

    const allowedTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    const extensionAllowed = /\.(pdf|docx)$/i.test(file.name);

    if (!extensionAllowed || !allowedTypes.includes(file.type)) {
        alert("Please upload a valid PDF or DOCX file.");
        fileInput.value = "";
        selectedFile = null;
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5 MB.");
        fileInput.value = "";
        selectedFile = null;
        return;
    }

    selectedFile = file;
    fileName.textContent = "✓ Selected: " + file.name;
}

fileInput.addEventListener("change", event => {
    handleFile(event.target.files[0]);
});

dropZone.addEventListener("dragover", event => {
    event.preventDefault();
    dropZone.style.borderColor = "#b59cff";
});

dropZone.addEventListener("dragleave", () => {
    dropZone.style.borderColor = "";
});

dropZone.addEventListener("drop", event => {
    event.preventDefault();
    dropZone.style.borderColor = "";

    const file = event.dataTransfer.files[0];
    if (!file) return;

    const transfer = new DataTransfer();
    transfer.items.add(file);
    fileInput.files = transfer.files;

    handleFile(file);
});

// DEMO ANALYSIS
// This is sample frontend data, not actual AI analysis.

analyzeBtn.addEventListener("click", () => {
    if (!selectedFile) {
        alert("Please upload your resume first!");
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.innerHTML = "Analyzing...";

    const resultPanel = document.getElementById("result-panel");

    setTimeout(() => {
        const demoScore = 85;
        const demoSkills = [
            "Python",
            "HTML",
            "CSS",
            "JavaScript",
            "SQL",
            "Flask",
            "Git"
        ];

        document.getElementById("score-number").textContent = demoScore;
        document.getElementById("score-message").textContent =
            "Your demo analysis is complete. Connect the AI backend for real feedback.";

        document.getElementById("overview-score").innerHTML =
            demoScore + "<small>/100</small>";

        document.getElementById("overview-matches").textContent = "4";
        document.getElementById("overview-skills").textContent = demoSkills.length;
        document.getElementById("overview-ready").textContent = "85%";

        document.getElementById("skill-result").textContent = demoSkills.length;
        document.getElementById("suggestion-result").textContent = "5";

        document.getElementById("skill-tags").innerHTML = "";

        demoSkills.forEach(skill => {
            const tag = document.createElement("span");
            tag.className = "skill-tag";
            tag.textContent = skill;
            document.getElementById("skill-tags").appendChild(tag);
        });

        const circle = document.getElementById("score-circle");
        circle.style.background =
            `conic-gradient(#9875ff ${demoScore * 3.6}deg, #252943 0deg)`;

        resultPanel.classList.remove("hidden");

        analyzeBtn.disabled = false;
        analyzeBtn.innerHTML =
            '<i data-lucide="sparkles"></i> Analyze Again';

        resultPanel.scrollIntoView({ behavior: "smooth" });
        lucide.createIcons();

    }, 1800);
});

// MOCK INTERVIEW

const questions = {
    Technical: [
        "Explain the difference between frontend and backend development.",
        "What is an API, and how does it work?",
        "Explain the concept of database normalization."
    ],
    HR: [
        "Tell me about yourself.",
        "What are your greatest strengths?",
        "Why should we hire you?"
    ],
    Python: [
        "What is the difference between a list and a tuple in Python?",
        "Explain Python decorators.",
        "What is the difference between == and is?"
    ],
    AI: [
        "What is a Large Language Model?",
        "Explain the concept of Retrieval-Augmented Generation.",
        "What is the difference between machine learning and deep learning?"
    ]
};

function startInterview() {
    const type = document.getElementById("interview-type").value;
    const list = questions[type];
    const question = list[Math.floor(Math.random() * list.length)];

    const box = document.getElementById("interview-question");
    box.textContent = "Interview Question: " + question;
    box.classList.remove("hidden");
}

// CHATBOT DEMO

const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");
const chatMessages = document.getElementById("chat-messages");

function sendMessage() {
    const message = chatInput.value.trim();

    if (!message) return;

    const userMessage = document.createElement("div");
    userMessage.className = "message user-message";
    userMessage.textContent = message;

    chatMessages.appendChild(userMessage);
    chatInput.value = "";

    const botMessage = document.createElement("div");
    botMessage.className = "message bot-message";
    botMessage.textContent = "Thanks for your question! This is the frontend demo. Once we connect the OpenAI API, I'll provide personalized career guidance based on your question and resume.";

    chatMessages.appendChild(botMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", event => {
    if (event.key === "Enter") sendMessage();
});

console.log("CareerAI frontend loaded successfully!");