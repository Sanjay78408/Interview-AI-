/* =========================================================
   INTERVIEW X
   AI INTERVIEW COMMAND CENTER
========================================================= */


/* =========================================================
   INTERVIEW QUESTIONS
========================================================= */

const questions = {

    technical: [
        "Tell me about yourself and your experience as a developer.",
        "What is the difference between let, var and const in JavaScript?",
        "Explain the concept of object-oriented programming.",
        "What is the difference between SQL and NoSQL databases?",
        "How does REST API communication work?",
        "Explain the difference between authentication and authorization.",
        "What is asynchronous programming?",
        "Explain the MVC architecture.",
        "What are the advantages of using Git?",
        "How would you optimize a slow web application?"
    ],

    hr: [
        "Tell me about yourself.",
        "Why should we hire you?",
        "What are your biggest strengths?",
        "What is your biggest weakness?",
        "Where do you see yourself in five years?",
        "Tell me about a difficult problem you solved.",
        "How do you handle pressure?",
        "Why do you want to join our company?",
        "Tell me about a time you worked in a team.",
        "Do you have any questions for us?"
    ],

    coding: [
        "Write a program to find the largest element in an array.",
        "How would you check whether a string is a palindrome?",
        "Find the first non-repeating character in a string.",
        "Explain how binary search works.",
        "Find duplicate elements in an array.",
        "Reverse a linked list.",
        "Find the factorial of a number using recursion.",
        "Explain the time complexity of sorting algorithms.",
        "Find the missing number from an array.",
        "Implement a stack using an array."
    ],

    system: [
        "Design a URL shortening service.",
        "How would you design a scalable chat application?",
        "Design an online food delivery system.",
        "How would you design a video streaming platform?",
        "Design a scalable notification system.",
        "How would you design an online banking system?",
        "Design a ride-sharing application.",
        "How would you design a social media platform?",
        "Design a distributed file storage system.",
        "How would you handle millions of API requests?"
    ]

};


/* =========================================================
   VARIABLES
========================================================= */

let currentMode = "technical";

let currentQuestion = 0;

let interviewStarted = false;

let timeLeft = 15 * 60;

let timerInterval = null;

let answeredQuestions = 0;


/* =========================================================
   DOM ELEMENTS
========================================================= */

const modeCards =
    document.querySelectorAll(".mode-card");

const questionText =
    document.getElementById("questionText");

const timerElement =
    document.getElementById("timer");

const answerInput =
    document.getElementById("answerInput");

const startButton =
    document.getElementById("startInterview");

const submitButton =
    document.getElementById("submitAnswer");

const micButton =
    document.getElementById("micButton");

const confidenceValue =
    document.getElementById("confidenceValue");

const targetRole =
    document.getElementById("targetRole");


/* =========================================================
   MODE SELECTION
========================================================= */

modeCards.forEach(card => {

    card.addEventListener("click", () => {

        modeCards.forEach(item => {

            item.classList.remove("active");

        });

        card.classList.add("active");

        currentMode =
            card.dataset.mode;

        currentQuestion = 0;

        updateQuestion();

    });

});


/* =========================================================
   UPDATE QUESTION
========================================================= */

function updateQuestion() {

    const questionList =
        questions[currentMode];

    questionText.textContent =
        questionList[currentQuestion];

    const questionNumber =
        document.querySelector(".question-number");

    questionNumber.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${questionList.length}`;

    answerInput.value = "";

}


/* =========================================================
   START INTERVIEW
========================================================= */

startButton.addEventListener(
    "click",
    startInterview
);


function startInterview() {

    if (interviewStarted) {

        showNotification(
            "Interview is already running.",
            "warning"
        );

        return;

    }


    interviewStarted = true;

    currentQuestion = 0;

    answeredQuestions = 0;

    timeLeft = 15 * 60;

    updateQuestion();

    startTimer();


    startButton.innerHTML = `

        <i class="fa-solid fa-stop"></i>

        Interview Running

        <i class="fa-solid fa-bolt"></i>

    `;


    showNotification(
        `AI interview started for ${targetRole.value}`,
        "success"
    );

}


/* =========================================================
   TIMER
========================================================= */

function startTimer() {

    clearInterval(timerInterval);


    timerInterval =
        setInterval(() => {

            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                endInterview();

                return;

            }


            timeLeft--;

            updateTimer();

        }, 1000);

}


function updateTimer() {

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;


    timerElement.textContent =

        `${String(minutes).padStart(2, "0")}:` +

        `${String(seconds).padStart(2, "0")}`;


    if (timeLeft <= 60) {

        timerElement.style.color =
            "#ef4444";

    }

}


/* =========================================================
   SUBMIT ANSWER
========================================================= */

submitButton.addEventListener(
    "click",
    submitAnswer
);


function submitAnswer() {

    if (!interviewStarted) {

        showNotification(
            "Start the interview first.",
            "warning"
        );

        return;

    }


    const answer =
        answerInput.value.trim();


    if (!answer) {

        showNotification(
            "Please enter an answer.",
            "warning"
        );

        answerInput.focus();

        return;

    }


    answeredQuestions++;


    /*
       Simulated AI evaluation
    */

    const score =
        calculateAnswerScore(answer);


    updateConfidence(score);


    showNotification(
        `Nova scored your answer: ${score}%`,
        "success"
    );


    currentQuestion++;


    const questionList =
        questions[currentMode];


    if (
        currentQuestion >=
        questionList.length
    ) {

        endInterview();

        return;

    }


    setTimeout(() => {

        updateQuestion();

    }, 800);

}


/* =========================================================
   ANSWER SCORE
========================================================= */

function calculateAnswerScore(answer) {

    let score = 60;


    const words =
        answer.split(/\s+/).length;


    if (words >= 20) {

        score += 8;

    }

    if (words >= 40) {

        score += 8;

    }

    if (words >= 70) {

        score += 5;

    }


    const keywords = [

        "experience",
        "project",
        "problem",
        "solution",
        "team",
        "result",
        "technology",
        "develop",
        "improve",
        "because"

    ];


    keywords.forEach(keyword => {

        if (
            answer.toLowerCase()
                .includes(keyword)
        ) {

            score += 1;

        }

    });


    score +=
        Math.floor(Math.random() * 8);


    return Math.min(score, 98);

}


/* =========================================================
   CONFIDENCE
========================================================= */

function updateConfidence(score) {

    confidenceValue.textContent =
        `${score}%`;


    if (score >= 85) {

        confidenceValue.style.color =
            "#22c55e";

    } else if (score >= 70) {

        confidenceValue.style.color =
            "#f59e0b";

    } else {

        confidenceValue.style.color =
            "#ef4444";

    }

}


/* =========================================================
   MICROPHONE / SPEECH RECOGNITION
========================================================= */

let recognition = null;

let isRecording = false;


if (
    "webkitSpeechRecognition" in window ||
    "SpeechRecognition" in window
) {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    recognition =
        new SpeechRecognition();


    recognition.continuous = true;

    recognition.interimResults = true;

    recognition.lang = "en-US";


    recognition.onresult =
        function(event) {

            let transcript = "";


            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                transcript +=
                    event.results[i][0].transcript;

            }


            answerInput.value =
                transcript;

        };


    recognition.onend =
        function() {

            if (isRecording) {

                recognition.start();

            }

        };

}


micButton.addEventListener(
    "click",
    toggleRecording
);


function toggleRecording() {

    if (!recognition) {

        showNotification(
            "Speech recognition is not supported in this browser.",
            "warning"
        );

        return;

    }


    if (!isRecording) {

        recognition.start();

        isRecording = true;

        micButton.classList.add(
            "recording"
        );


        micButton.innerHTML = `

            <i class="fa-solid fa-stop"></i>

            Recording...

        `;


    } else {

        recognition.stop();

        isRecording = false;

        micButton.classList.remove(
            "recording"
        );


        micButton.innerHTML = `

            <i class="fa-solid fa-microphone"></i>

            Speak

        `;

    }

}


/* =========================================================
   END INTERVIEW
========================================================= */

function endInterview() {

    clearInterval(timerInterval);

    interviewStarted = false;


    startButton.innerHTML = `

        <i class="fa-solid fa-play"></i>

        Start New Interview

        <i class="fa-solid fa-arrow-right"></i>

    `;


    showNotification(
        "Interview completed! View your performance below.",
        "success"
    );


    updateReadiness();

}


/* =========================================================
   READINESS UPDATE
========================================================= */

function updateReadiness() {

    const readiness =
        document.querySelector(
            ".stat-card strong"
        );


    if (!readiness) return;


    const current =
        parseInt(
            readiness.textContent
        );


    const improvement =
        Math.floor(
            Math.random() * 4
        ) + 1;


    readiness.textContent =
        `${Math.min(current + improvement, 99)}%`;

}


/* =========================================================
   DIFFICULTY SELECTION
========================================================= */

const difficultyButtons =
    document.querySelectorAll(
        ".difficulty-options button"
    );


difficultyButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            difficultyButtons.forEach(
                item => {

                    item.classList.remove(
                        "selected"
                    );

                }
            );


            button.classList.add(
                "selected"
            );


            showNotification(
                `Difficulty set to ${button.textContent}`,
                "success"
            );

        }
    );

});


/* =========================================================
   NOTIFICATION SYSTEM
========================================================= */

function showNotification(
    message,
    type = "success"
) {

    const notification =
        document.createElement("div");


    notification.className =
        "custom-notification";


    let icon =
        "fa-circle-check";


    if (type === "warning") {

        icon =
            "fa-triangle-exclamation";

    }


    notification.innerHTML = `

        <i class="fa-solid ${icon}"></i>

        <span>${message}</span>

    `;


    notification.style.position =
        "fixed";

    notification.style.right =
        "25px";

    notification.style.top =
        "95px";

    notification.style.zIndex =
        "9999";

    notification.style.display =
        "flex";

    notification.style.alignItems =
        "center";

    notification.style.gap =
        "10px";

    notification.style.padding =
        "13px 17px";

    notification.style.border =
        "1px solid rgba(139,92,246,.3)";

    notification.style.borderRadius =
        "12px";

    notification.style.background =
        "rgba(12,19,41,.95)";

    notification.style.color =
        "#fff";

    notification.style.fontSize =
        "11px";

    notification.style.boxShadow =
        "0 20px 50px rgba(0,0,0,.4)";

    notification.style.backdropFilter =
        "blur(15px)";


    if (type === "warning") {

        notification.style.borderColor =
            "rgba(245,158,11,.4)";

    }


    document.body.appendChild(
        notification
    );


    setTimeout(() => {

        notification.style.opacity =
            "0";

        notification.style.transform =
            "translateX(30px)";

        notification.style.transition =
            "0.4s";


        setTimeout(() => {

            notification.remove();

        }, 400);

    }, 3000);

}


/* =========================================================
   NAVIGATION ACTIVE LINK
========================================================= */

const navLinks =
    document.querySelectorAll(
        ".navbar nav a"
    );


const pageSections =
    document.querySelectorAll(
        "section[id]"
    );


window.addEventListener(
    "scroll",
    () => {

        let currentSection = "";


        pageSections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;


            if (
                window.scrollY >= sectionTop
            ) {

                currentSection =
                    section.id;

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);


/* =========================================================
   REPORT BUTTON
========================================================= */

const reportButton =
    document.querySelector(
        ".view-report"
    );


if (reportButton) {

    reportButton.addEventListener(
        "click",
        () => {

            showNotification(
                "Full AI performance report will be generated here.",
                "success"
            );

        }
    );

}


/* =========================================================
   PRACTICE WEAK SKILL
========================================================= */

const practiceButton =
    document.querySelector(
        ".practice-btn"
    );


if (practiceButton) {

    practiceButton.addEventListener(
        "click",
        () => {

            currentMode =
                "system";


            modeCards.forEach(card => {

                card.classList.remove(
                    "active"
                );


                if (
                    card.dataset.mode ===
                    "system"
                ) {

                    card.classList.add(
                        "active"
                    );

                }

            });


            updateQuestion();


            document
                .getElementById("interview")
                .scrollIntoView({
                    behavior: "smooth"
                });


            showNotification(
                "System Design practice started.",
                "success"
            );

        }
    );

}


/* =========================================================
   KEYBOARD SHORTCUTS
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        /*
           Ctrl + Enter
           Submit answer
        */

        if (
            event.ctrlKey &&
            event.key === "Enter"
        ) {

            submitAnswer();

        }


        /*
           Space
           Start / stop recording
        */

        if (
            event.ctrlKey &&
            event.code === "Space"
        ) {

            event.preventDefault();

            toggleRecording();

        }

    }
);


/* =========================================================
   TEXTAREA LIVE CONFIDENCE
========================================================= */

answerInput.addEventListener(
    "input",
    () => {

        const words =
            answerInput.value
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length;


        let confidence = 55;


        if (words >= 10) {

            confidence += 5;

        }

        if (words >= 25) {

            confidence += 8;

        }

        if (words >= 50) {

            confidence += 10;

        }

        if (words >= 80) {

            confidence += 7;

        }


        confidence =
            Math.min(confidence, 95);


        confidenceValue.textContent =
            `${confidence}%`;

    }
);


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateQuestion();

        updateTimer();

        console.log(
            "InterviewX AI Command Center loaded."
        );

    }
);