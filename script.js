// ---------------- Existing code ----------------
const topicButtons = document.querySelectorAll(".topic-btn");
const timeButtons = document.querySelectorAll(".time-btn");
const time = document.getElementById("time");
const startBtn = document.getElementById("start");
const configBox = document.getElementById("config");
const appBox = document.getElementById("app");
const toast = document.getElementById("toast");
const questionEl = document.getElementById("quection");
const optionButtons = document.querySelectorAll(".option-btn");

let selectedTopic = "";
let selectedTime = 0;
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let countdown;

// ---------------- Updated questions ----------------
const questions = {
    programming: [
        {
            question: "What does HTML stand for?",
            answers: [
                { text: "Hyperlinks and Text Markup Language", correct: false },
                { text: "Home Tool Markup Language", correct: false },
                { text: "HyperText Markup Language", correct: true },
                { text: "HighText Machine Language", correct: false }
            ]
        },
        {
            question: "Which company developed JavaScript?",
            answers: [
                { text: "Netscape", correct: true },
                { text: "Microsoft", correct: false },
                { text: "Google", correct: false },
                { text: "Sun Microsystems", correct: false }
            ]
        },
        {
            question: "Which of the following is NOT a programming language?",
            answers: [
                { text: "Python", correct: false },
                { text: "Java", correct: false },
                { text: "HTML", correct: true },
                { text: "C++", correct: false }
            ]
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            answers: [
                { text: "//", correct: true },
                { text: "/* */", correct: false },
                { text: "#", correct: false },
                { text: "<!-- -->", correct: false }
            ]
        },
        {
            question: "Which HTML tag is used to include JavaScript code?",
            answers: [
                { text: "<javascript>", correct: false },
                { text: "<script>", correct: true },
                { text: "<code>", correct: false },
                { text: "<js>", correct: false }
            ]
        },
        {
            question: "What does CSS stand for?",
            answers: [
                { text: "Colorful Style Sheets", correct: false },
                { text: "Creative Style System", correct: false },
                { text: "Computer Style Syntax", correct: false },
                { text: "Cascading Style Sheets", correct: true },
            ]
        },
        {
            question: "Which of these is a JavaScript framework?",
            answers: [
                { text: "Laravel", correct: false },
                { text: "Django", correct: false },
                { text: "Spring", correct: false },
                { text: "React", correct: true },
            ]
        },
        {
            question: "Which operator is used to assign a value to a variable in JavaScript?",
            answers: [
                { text: "=", correct: true },
                { text: "==", correct: false },
                { text: "===", correct: false },
                { text: ":=", correct: false }
            ]
        },
        {
            question: "Which keyword is used to declare a constant in JavaScript?",
            answers: [
                { text: "const", correct: true },
                { text: "var", correct: false },
                { text: "let", correct: false },
                { text: "static", correct: false }
            ]
        },
        {
            question: "Which of the following is used to define styles for a web page?",
            answers: [
                { text: "HTML", correct: false },
                { text: "CSS", correct: true },
                { text: "JavaScript", correct: false },
                { text: "SQL", correct: false }
            ]
        }
        ],


    geography: [
        {
            question: "What is the capital of Japan?",
            answers: [
                { text: "Tokyo", correct: true },
                { text: "Kyoto", correct: false },
                { text: "Osaka", correct: false },
                { text: "Nagoya", correct: false }
            ]
        },
        {
            question: "Which is the largest continent by area?",
            answers: [
                { text: "Asia", correct: true },
                { text: "Africa", correct: false },
                { text: "North America", correct: false },
                { text: "Europe", correct: false }
            ]
        },
        {
            question: "What is the longest river in the world?",
            answers: [
                { text: "Nile", correct: true },
                { text: "Amazon", correct: false },
                { text: "Yangtze", correct: false },
                { text: "Mississippi", correct: false }
            ]
        },
        {
            question: "Which country has the largest population?",
            answers: [
                { text: "India", correct: false },
                { text: "United States", correct: false },
                { text: "China", correct: true },
                { text: "Indonesia", correct: false }
            ]
        },
        {
            question: "What is the capital of Australia?",
            answers: [
                { text: "Canberra", correct: true },
                { text: "Sydney", correct: false },
                { text: "Melbourne", correct: false },
                { text: "Brisbane", correct: false }
            ]
        },
        {
            question: "Mount Everest lies in which mountain range?",
            answers: [
                { text: "Andes", correct: false },
                { text: "Rockies", correct: false },
                { text: "Alps", correct: false },
                { text: "Himalayas", correct: true }
            ]
        },
        {
            question: "Which desert is the largest in the world?",
            answers: [
                { text: "Gobi", correct: false },
                { text: "Kalahari", correct: false },
                { text: "Sahara", correct: true },
                { text: "Arabian", correct: false }
            ]
        },
        {
            question: "Which ocean is the deepest?",
            answers: [
                { text: "Pacific Ocean", correct: true },
                { text: "Atlantic Ocean", correct: false },
                { text: "Indian Ocean", correct: false },
                { text: "Arctic Ocean", correct: false }
            ]
        },
        {
            question: "Which country is known as the Land of the Rising Sun?",
            answers: [
                { text: "Thailand", correct: false },
                { text: "Japan", correct: true },
                { text: "South Korea", correct: false },
                { text: "Philippines", correct: false }
            ]
        },
        {
            question: "What is the capital of Canada?",
            answers: [
                { text: "Toronto", correct: false },
                { text: "Vancouver", correct: false },
                { text: "Ottawa", correct: true },
                { text: "Montreal", correct: false }
            ]
        }
    ],

    mathematics: [
        {
            question: "What is 12 * 8?",
            answers: [
                { text: "96", correct: true },
                { text: "88", correct: false },
                { text: "108", correct: false },
                { text: "128", correct: false }
            ]
        },
        {
            question: "What is the square root of 144?",
            answers: [
                { text: "14", correct: false },
                { text: "12", correct: true },
                { text: "10", correct: false },
                { text: "16", correct: false }
            ]
        },
        {
            question: "What is 15 + 27?",
            answers: [
                { text: "32", correct: false },
                { text: "42", correct: true },
                { text: "52", correct: false },
                { text: "47", correct: false }
            ]
        },
        {
            question: "What is 81 ÷ 9?",
            answers: [
                { text: "9", correct: true },
                { text: "8", correct: false },
                { text: "7", correct: false },
                { text: "6", correct: false }
            ]
        },
        {
            question: "What is 7 squared (7²)?",
            answers: [
                { text: "49", correct: true },
                { text: "42", correct: false },
                { text: "56", correct: false },
                { text: "36", correct: false }
            ]
        },
        {
            question: "What is the value of π (pi) approximately?",
            answers: [
                { text: "2.71", correct: false },
                { text: "3.41", correct: false },
                { text: "1.61", correct: false },
                { text: "3.14", correct: true }
            ]
        },
        {
            question: "What is 100 - 37?",
            answers: [
                { text: "73", correct: false },
                { text: "63", correct: true },
                { text: "57", correct: false },
                { text: "67", correct: false }
            ]
        },
        {
            question: "What is 25 * 4?",
            answers: [
                { text: "75", correct: false },
                { text: "100", correct: true },
                { text: "125", correct: false },
                { text: "90", correct: false }
            ]
        },
        {
            question: "What is 50% of 200?",
            answers: [
                { text: "50", correct: false },
                { text: "150", correct: false },
                { text: "75", correct: false },
                { text: "100", correct: true }
            ]
        },
        {
            question: "What is 9 * 9?",
            answers: [
                { text: "81", correct: true },
                { text: "72", correct: false },
                { text: "99", correct: false },
                { text: "91", correct: false }
            ]
        }
        ],


    entertainment: [
        {
            question: "Who directed the movie 'Inception'?",
            answers: [
                { text: "Christopher Nolan", correct: true },
                { text: "Steven Spielberg", correct: false },
                { text: "James Cameron", correct: false },
                { text: "Quentin Tarantino", correct: false }
            ]
        },
        {
            question: "Which TV series features the character 'Walter White'?",
            answers: [
                { text: "The Sopranos", correct: false },
                { text: "Better Call Saul", correct: false },
                { text: "Breaking Bad", correct: true },
                { text: "Narcos", correct: false }
            ]
        },
        {
            question: "Which movie won the Oscar for Best Picture in 1994?",
            answers: [
                { text: "Forrest Gump", correct: true },
                { text: "Pulp Fiction", correct: false },
                { text: "The Shawshank Redemption", correct: false },
                { text: "Braveheart", correct: false }
            ]
        },
        {
            question: "Who is known as the 'King of Pop'?",
            answers: [
                { text: "Elvis Presley", correct: false },
                { text: "Prince", correct: false },
                { text: "Freddie Mercury", correct: false },
                { text: "Michael Jackson", correct: true }
            ]
        },
        {
            question: "Which animated movie features a character named 'Woody'?",
            answers: [
                { text: "Shrek", correct: false },
                { text: "Finding Nemo", correct: false },
                { text: "Toy Story", correct: true },
                { text: "Frozen", correct: false }
            ]
        },
        {
            question: "Who played Jack in the movie 'Titanic'?",
            answers: [
                { text: "Brad Pitt", correct: false },
                { text: "Leonardo DiCaprio", correct: true },
                { text: "Tom Cruise", correct: false },
                { text: "Matt Damon", correct: false }
            ]
        },
        {
            question: "Which band released the song 'Bohemian Rhapsody'?",
            answers: [
                { text: "The Beatles", correct: false },
                { text: "Queen", correct: true },
                { text: "Pink Floyd", correct: false },
                { text: "Led Zeppelin", correct: false }
            ]
        },
        {
            question: "What is the highest-grossing movie of all time (as of 2023)?",
            answers: [
                { text: "Avengers: Endgame", correct: false },
                { text: "Titanic", correct: false },
                { text: "Avatar", correct: true },
                { text: "Star Wars: The Force Awakens", correct: false }
            ]
        },
        {
            question: "Which TV show is set in the fictional land of Westeros?",
            answers: [
                { text: "Game of Thrones", correct: true },
                { text: "The Witcher", correct: false },
                { text: "Vikings", correct: false },
                { text: "Lord of the Rings: The Rings of Power", correct: false }
            ]
        },
        {
            question: "Who voiced the character of 'Shrek'?",
            answers: [
                { text: "Eddie Murphy", correct: false },
                { text: "Mike Myers", correct: true },
                { text: "Tom Hanks", correct: false },
                { text: "Adam Sandler", correct: false }
            ]
        }
        ]

};

// ---------------- Event listeners ----------------
topicButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        topicButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedTopic = btn.textContent.toLowerCase();
    });
});

timeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        timeButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedTime = parseInt(btn.textContent);
        time.textContent = selectedTime;
    });
});

// Start quiz
startBtn.addEventListener("click", () => {
    if (selectedTopic === "" || selectedTime === 0) {
        showToast("⚠️ Choose the topic and number of questions first!");
    } else {
        showToast("✅ The game has begun!");
        configBox.classList.add("hidden");
        appBox.classList.remove("hidden");
        startQuiz();
    }
});

// ---------------- New functions ----------------
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    shuffledQuestions = getRandomQuestions(questions[selectedTopic], 10);
    showQuestion();
}

function getRandomQuestions(arr, num) {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, num);
}

function showQuestion() {
    resetState();
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;

    optionButtons.forEach((btn, index) => {
        btn.textContent = currentQuestion.answers[index].text;
        btn.onclick = () => selectAnswer(currentQuestion.answers[index]);
    });

    startCountdown();
}

function resetState() {
    clearInterval(countdown);
    time.textContent = selectedTime;
}

function startCountdown() {
    let remaining = selectedTime;
    time.textContent = remaining;

    countdown = setInterval(() => {
        remaining--;
        time.textContent = remaining;

        if (remaining <= 0) {
            clearInterval(countdown);
            showToast("⏰ Time's up! Wrong answer counted.");
            nextQuestion();
        }
    }, 3000);
}

function selectAnswer(answer) {
    clearInterval(countdown);
    if (answer.correct) {
        score++;
        showToast("✅ Correct!");
    } else {
        showToast("❌ Wrong!");
    }
    nextQuestion();
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showToast(`🏁 Game Over! Your score: ${score}/${shuffledQuestions.length}`);
        appBox.classList.add("hidden");
        configBox.classList.remove("hidden");
    }
}

// ---------------- Toast function ----------------
function showToast(message) {
    toast.textContent = message;
    toast.className = "toast show";
    setTimeout(() => {
        toast.className = toast.className.replace("show", "");
    }, 8000);
}
