/*
 * QuizQuest - Main JavaScript
 * Handles navigation, quiz questions, scoring and results.
 */

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 0. THEME AND TEXT SIZE SETTINGS
    // ==========================================

    const themeToggle = document.getElementById("theme-toggle");
    const decreaseText = document.getElementById("decrease-text");
    const increaseText = document.getElementById("increase-text");

    const htmlElement = document.documentElement;

    const textSizes = [90, 100, 110, 120];

    let savedTheme = "light";
    let savedTextSize = 100;

    // Load saved settings safely.
    try {
        savedTheme =
            localStorage.getItem("quizquest-theme") || "light";

        savedTextSize =
            Number(localStorage.getItem("quizquest-text-size")) || 100;
    } catch (error) {
        console.warn("Browser settings could not be loaded.");
    }

    // Check that saved theme is valid.
    if (savedTheme !== "light" && savedTheme !== "dark") {
        savedTheme = "light";
    }

    // Check that saved text size is valid.
    if (!textSizes.includes(savedTextSize)) {
        savedTextSize = 100;
    }

    // Apply the selected theme.
    function applyTheme(theme) {

        htmlElement.setAttribute("data-theme", theme);

        if (themeToggle) {

            if (theme === "dark") {
                themeToggle.textContent = "☀";

                themeToggle.setAttribute(
                    "aria-label",
                    "Switch to light mode"
                );

                themeToggle.setAttribute(
                    "title",
                    "Switch to light mode"
                );

            } else {
                themeToggle.textContent = "☾";

                themeToggle.setAttribute(
                    "aria-label",
                    "Switch to dark mode"
                );

                themeToggle.setAttribute(
                    "title",
                    "Switch to dark mode"
                );
            }
        }
    }

    // Save and apply the selected theme.
    function saveTheme(theme) {

        try {
            localStorage.setItem("quizquest-theme", theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }

        applyTheme(theme);
    }

    // Apply the selected text size.
    function applyTextSize(size) {

        htmlElement.style.fontSize = size + "%";

        try {
            localStorage.setItem(
                "quizquest-text-size",
                String(size)
            );
        } catch (error) {
            console.warn("Text size preference could not be saved.");
        }
    }

    // Apply saved preferences when the page loads.
    applyTheme(savedTheme);
    applyTextSize(savedTextSize);

    // Switch between light and dark mode.
    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const currentTheme =
                htmlElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            saveTheme(newTheme);
        });
    }

    // Decrease text size.
    if (decreaseText) {

        decreaseText.addEventListener("click", function () {

            const currentSize =
                Number(localStorage.getItem("quizquest-text-size")) || 100;

            const currentIndex =
                textSizes.indexOf(currentSize);

            if (currentIndex > 0) {

                const newSize =
                    textSizes[currentIndex - 1];

                applyTextSize(newSize);
            }
        });
    }

    // Increase text size.
    if (increaseText) {

        increaseText.addEventListener("click", function () {

            const currentSize =
                Number(localStorage.getItem("quizquest-text-size")) || 100;

            const currentIndex =
                textSizes.indexOf(currentSize);

            if (currentIndex < textSizes.length - 1) {

                const newSize =
                    textSizes[currentIndex + 1];

                applyTextSize(newSize);
            }
        });
    }


    // ==========================================
    // 1. MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isExpanded =
                menuToggle.getAttribute("aria-expanded") === "true";

            menuToggle.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            navLinks.classList.toggle("open");
        });
    }


    // ==========================================
    // 2. SHARED HELPER FUNCTIONS
    // ==========================================

    function shuffleArray(array) {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function normaliseAnswer(value) {
        return String(value)
            .trim()
            .toLowerCase()
            .replace(/\s+/g, " ");
    }


    // ==========================================
    // 3. RESULTS PAGE
    // ==========================================

    const reviewContainer =
        document.getElementById("review-container");

    if (reviewContainer) {
        displayResults();

        const retakeButton =
            document.getElementById("retake-btn");

        if (retakeButton) {
            retakeButton.addEventListener("click", function () {
                const savedResults =
                    sessionStorage.getItem("quizResults");

                if (savedResults) {
                    try {
                        const results = JSON.parse(savedResults);

                        window.location.href =
                            "quiz.html?length=" + results.total;
                    } catch (error) {
                        window.location.href = "quiz.html?length=10";
                    }
                } else {
                    window.location.href = "quiz.html?length=10";
                }
            });
        }
    }


    // Display saved quiz results
    function displayResults() {

        const savedResults =
            sessionStorage.getItem("quizResults");

        if (!savedResults) {
            reviewContainer.textContent =
                "No quiz results were found. Please complete a quiz first.";
            return;
        }

        let results;

        try {
            results = JSON.parse(savedResults);
        } catch (error) {
            reviewContainer.textContent =
                "Your results could not be loaded. Please try another quiz.";
            return;
        }

        if (
            !results ||
            !Array.isArray(results.review) ||
            typeof results.score !== "number" ||
            typeof results.total !== "number"
        ) {
            reviewContainer.textContent =
                "Your results could not be loaded. Please complete another quiz.";
            return;
        }

        const finalScore =
            document.getElementById("final-score");

        const scoreTotal =
            document.getElementById("score-total");

        const scorePercentage =
            document.getElementById("score-percentage");

        const correctCount =
            document.getElementById("correct-count");

        const incorrectCount =
            document.getElementById("incorrect-count");

        const finalPercentage =
            document.getElementById("final-percentage-stat");

        const performanceMessage =
            document.getElementById("performance-message");


        // Update score summary
        if (finalScore) {
            finalScore.textContent = results.score;
        }

        if (scoreTotal) {
            scoreTotal.textContent = "/ " + results.total;
        }

        if (scorePercentage) {
            scorePercentage.textContent =
                results.percentage + "%";
        }

        if (correctCount) {
            correctCount.textContent = results.score;
        }

        if (incorrectCount) {
            incorrectCount.textContent =
                results.total - results.score;
        }

        if (finalPercentage) {
            finalPercentage.textContent =
                results.percentage + "%";
        }


        // Performance message
        if (performanceMessage) {

            if (results.percentage >= 80) {
                performanceMessage.textContent =
                    "Excellent work! You really know your stuff!";

            } else if (results.percentage >= 60) {
                performanceMessage.textContent =
                    "Well done! You have a good level of knowledge.";

            } else if (results.percentage >= 40) {
                performanceMessage.textContent =
                    "Good effort! Keep practising to improve.";

            } else {
                performanceMessage.textContent =
                    "Keep practising! Every attempt helps you learn.";
            }
        }


        // Display answer review
        reviewContainer.innerHTML = "";

        results.review.forEach(function (item, index) {

            const article =
                document.createElement("article");

            article.className = "review-card";

            const heading =
                document.createElement("h3");

            heading.textContent =
                "Question " + (index + 1) + ": " + item.question;

            const status =
                document.createElement("p");

            status.className = item.correct
                ? "correct-answer"
                : "incorrect-answer";

            status.textContent = item.correct
                ? "Correct"
                : "Incorrect";

            const yourAnswer =
                document.createElement("p");

            yourAnswer.textContent =
                "Your answer: " + item.userAnswer;

            const correctAnswer =
                document.createElement("p");

            correctAnswer.textContent =
                "Correct answer: " + item.correctAnswer;

            const explanation =
                document.createElement("p");

            explanation.textContent =
                "Explanation: " + item.explanation;

            article.appendChild(heading);
            article.appendChild(status);
            article.appendChild(yourAnswer);

            if (!item.correct) {
                article.appendChild(correctAnswer);
            }

            article.appendChild(explanation);

            reviewContainer.appendChild(article);
        });
    }


    // ==========================================
    // 4. QUIZ PAGE INITIALISATION
    // ==========================================

    const questionArea =
        document.getElementById("question-area");

    // Stop if this is not the quiz page.
    if (!questionArea) {
        return;
    }

    // Check that questions.js has loaded.
    if (typeof questionBank === "undefined") {
        questionArea.textContent =
            "The question bank could not be loaded. Please check your file paths.";
        return;
    }


    // ==========================================
    // 5. SELECT QUIZ LENGTH AND QUESTION GROUP
    // ==========================================

    const urlParameters =
        new URLSearchParams(window.location.search);

    const requestedLength =
        Number(urlParameters.get("length")) || 10;

    const allowedLengths = [10, 20, 30];

    const quizLength =
        allowedLengths.includes(requestedLength)
            ? requestedLength
            : 10;

    let availableQuestions = [];

    // Quick Quiz: questions 1-10
    if (quizLength === 10) {

        availableQuestions = questionBank.filter(function (question) {
            return question.id >= 1 && question.id <= 10;
        });

    }

    // Standard Quiz: questions 11-30
    else if (quizLength === 20) {

        availableQuestions = questionBank.filter(function (question) {
            return question.id >= 11 && question.id <= 30;
        });

    }

    // Challenge Quiz: questions 31-60
    else if (quizLength === 30) {

        availableQuestions = questionBank.filter(function (question) {
            return question.id >= 31 && question.id <= 60;
        });

    }


    // Check that enough questions are available.
    if (availableQuestions.length < quizLength) {

        questionArea.textContent =
            "There are not enough questions available for this quiz. " +
            "Please check that your questions.js file contains questions " +
            (quizLength === 10 ? "1-10." :
                quizLength === 20 ? "11-30." : "31-60.");

        return;
    }


    // ==========================================
    // 6. QUIZ VARIABLES AND ELEMENTS
    // ==========================================

    let currentQuestion = 0;

    let userAnswers = [];

    const questionCounter =
        document.getElementById("question-counter");

    const answeredCounter =
        document.getElementById("answered-counter");

    const progressTrack =
        document.getElementById("progress-track");

    const progressBar =
        document.getElementById("progress-bar");

    const quizMessage =
        document.getElementById("quiz-message");

    const previousButton =
        document.getElementById("previous-btn");

    const nextButton =
        document.getElementById("next-btn");

    const submitButton =
        document.getElementById("submit-btn");

    const quizDescription =
        document.getElementById("quiz-description");


    // Randomise questions within the selected group.
    // Also randomise multiple-choice options.
    const quizQuestions = shuffleArray(availableQuestions)
        .slice(0, quizLength)
        .map(function (question) {

            const copiedQuestion = { ...question };

            if (copiedQuestion.type === "multiple") {
                copiedQuestion.options =
                    shuffleArray(copiedQuestion.options);
            }

            return copiedQuestion;
        });


    // Update quiz introduction.
    if (quizDescription) {
        quizDescription.textContent =
            quizLength + " questions. One point each. Good luck!";
    }


    // Update progress bar maximum.
    if (progressTrack) {
        progressTrack.setAttribute(
            "aria-valuemax",
            quizLength
        );
    }


    // Clear previous results when starting a new quiz.
    sessionStorage.removeItem("quizResults");


    // ==========================================
    // 7. DISPLAY QUESTIONS
    // ==========================================

    function displayQuestion() {

        const question =
            quizQuestions[currentQuestion];

        // Update question counter.
        if (questionCounter) {
            questionCounter.textContent =
                "Question " +
                (currentQuestion + 1) +
                " of " +
                quizLength;
        }

        updateAnsweredCounter();

        // Update navigation buttons.
        if (previousButton) {
            previousButton.disabled =
                currentQuestion === 0;
        }

        if (nextButton) {
            nextButton.hidden =
                currentQuestion === quizLength - 1;
        }

        if (submitButton) {
            submitButton.hidden =
                currentQuestion !== quizLength - 1;
        }

        if (quizMessage) {
            quizMessage.textContent = "";
        }


        // Create question heading.
        let html = `
            <h2 id="question-title" tabindex="-1">
                ${escapeHTML(question.question)}
            </h2>
        `;


        // Multiple-choice questions.
        if (question.type === "multiple") {

            html += '<div class="answer-options">';

            question.options.forEach(function (option) {

                const selected =
                    userAnswers[currentQuestion] === option;

                html += `
                    <label class="answer-option">
                        <input
                            type="radio"
                            name="question-answer"
                            value="${escapeHTML(option)}"
                            ${selected ? "checked" : ""}
                        >
                        <span>${escapeHTML(option)}</span>
                    </label>
                `;
            });

            html += "</div>";
        }


        // True or false questions.
        else if (question.type === "truefalse") {

            ["true", "false"].forEach(function (option) {

                const selected =
                    userAnswers[currentQuestion] === option;

                html += `
                    <label class="answer-option">
                        <input
                            type="radio"
                            name="question-answer"
                            value="${option}"
                            ${selected ? "checked" : ""}
                        >
                        <span>
                            ${option === "true" ? "True" : "False"}
                        </span>
                    </label>
                `;
            });
        }


        // Fill-in-the-blank questions.
        else if (question.type === "fill") {

            const savedAnswer =
                userAnswers[currentQuestion] || "";

            html += `
                <label for="short-answer">
                    Your answer:
                </label>

                <input
                    type="text"
                    id="short-answer"
                    name="question-answer"
                    value="${escapeHTML(savedAnswer)}"
                    autocomplete="off"
                >
            `;
        }


        // Display question.
        questionArea.innerHTML = html;


        // Add listeners to answer inputs.
        const answerInputs =
            questionArea.querySelectorAll(
                'input[name="question-answer"]'
            );

        answerInputs.forEach(function (input) {

            input.addEventListener("change", function () {
                saveCurrentAnswer();
                updateAnsweredCounter();
                updateProgress();
            });

            if (input.type === "text") {
                input.addEventListener("input", function () {
                    saveCurrentAnswer();
                    updateAnsweredCounter();
                    updateProgress();
                });
            }
        });

        updateProgress();
    }


    // ==========================================
    // 8. SAVE ANSWERS
    // ==========================================

    function saveCurrentAnswer() {

        const question =
            quizQuestions[currentQuestion];

        if (question.type === "fill") {

            const input =
                document.getElementById("short-answer");

            if (input && input.value.trim() !== "") {
                userAnswers[currentQuestion] =
                    input.value.trim();
            } else {
                userAnswers[currentQuestion] = undefined;
            }

        } else {

            const selected =
                document.querySelector(
                    'input[name="question-answer"]:checked'
                );

            if (selected) {
                userAnswers[currentQuestion] =
                    selected.value;
            } else {
                userAnswers[currentQuestion] = undefined;
            }
        }
    }


    // ==========================================
    // 9. UPDATE ANSWERED COUNTER
    // ==========================================

    function updateAnsweredCounter() {

        const answered =
            userAnswers.filter(function (answer) {
                return answer !== undefined &&
                    answer !== "";
            }).length;

        if (answeredCounter) {
            answeredCounter.textContent =
                answered + " of " + quizLength + " answered";
        }
    }


    // ==========================================
    // 10. UPDATE PROGRESS BAR
    // ==========================================

    function updateProgress() {

        const answered =
            userAnswers.filter(function (answer) {
                return answer !== undefined &&
                    answer !== "";
            }).length;

        const percentage =
            (answered / quizLength) * 100;

        if (progressBar) {
            progressBar.style.width =
                percentage + "%";
        }

        if (progressTrack) {
            progressTrack.setAttribute(
                "aria-valuenow",
                answered
            );
        }
    }


    // ==========================================
    // 11. PREVIOUS QUESTION BUTTON
    // ==========================================

    if (previousButton) {
        previousButton.addEventListener("click", function () {

            saveCurrentAnswer();

            if (currentQuestion > 0) {
                currentQuestion--;

                displayQuestion();

                document.getElementById("question-title").focus();
            }
        });
    }


    // ==========================================
    // 12. NEXT QUESTION BUTTON
    // ==========================================

    if (nextButton) {
        nextButton.addEventListener("click", function () {

            saveCurrentAnswer();

            if (currentQuestion < quizLength - 1) {
                currentQuestion++;

                displayQuestion();

                document.getElementById("question-title").focus();
            }
        });
    }


    // ==========================================
    // 13. SUBMIT QUIZ
    // ==========================================

    if (submitButton) {
        submitButton.addEventListener("click", function () {

            saveCurrentAnswer();

            // Check for unanswered questions.
            const unanswered =
                userAnswers.filter(function (answer) {
                    return answer === undefined ||
                        answer === "";
                }).length;

            if (unanswered > 0) {

                if (quizMessage) {
                    quizMessage.textContent =
                        "Please answer all questions before submitting. " +
                        unanswered +
                        " question(s) remain unanswered.";
                }

                return;
            }

            // Confirm submission.
            const confirmed = window.confirm(
                "Are you sure you want to submit your quiz?"
            );

            if (!confirmed) {
                return;
            }

            calculateResults();
        });
    }


    // ==========================================
    // 14. CALCULATE RESULTS
    // ==========================================

    function calculateResults() {

        let score = 0;

        const review = quizQuestions.map(
            function (question, index) {

                const userAnswer =
                    userAnswers[index];

                const correct =
                    normaliseAnswer(userAnswer) ===
                    normaliseAnswer(question.answer);

                if (correct) {
                    score++;
                }

                return {
                    question: question.question,
                    userAnswer: userAnswer,
                    correctAnswer: question.answer,
                    explanation: question.explanation,
                    correct: correct
                };
            }
        );


        // Calculate percentage.
        const percentage =
            Math.round((score / quizLength) * 100);


        // Store results for results page.
        const results = {
            score: score,
            total: quizLength,
            percentage: percentage,
            review: review
        };

        sessionStorage.setItem(
            "quizResults",
            JSON.stringify(results)
        );


        // Open results page.
        window.location.href = "results.html";
    }


    // ==========================================
    // 15. START THE QUIZ
    // ==========================================

    displayQuestion();

});