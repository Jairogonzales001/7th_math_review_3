// Answer key for all questions
const answers = {
    // Topic 1: Real Numbers
    '1-1': { correct: 'c', explanation: '√11 is irrational because 11 is not a perfect square. √49 = 7 (rational), 0.75 is a terminating decimal (rational), and -8/3 is a fraction (rational).' },
    '1-2': { correct: 'b', explanation: '√36 = 6 and √49 = 7, so √45 is between 6 and 7.' },
    '1-3': { correct: 'b', explanation: 'Irrational + Rational = Irrational. Since √7 is irrational, √7 + 3 is also irrational.' },
    '1-4': { correct: 'c', explanation: '√50 ≈ 7.07, 7.0̄ = 7.000... = 7, 7.1 = 7.1. So the order is: 7.0̄, 7.1, √50' },
    '1-5': { correct: 'c', explanation: '√64/16 = √4 = 2, which is a whole number.' },

    // Topic 2: Laws of Exponents
    '2-1': { correct: 'b', explanation: 'When multiplying with the same base, ADD exponents: m⁵ · m³ = m⁵⁺³ = m⁸' },
    '2-2': { correct: 'c', explanation: '(2y³)⁴ = 2⁴ · y³·⁴ = 16y¹²' },
    '2-3': { correct: 'c', explanation: 'When dividing with the same base, SUBTRACT exponents: a¹⁰ ÷ a⁴ = a¹⁰⁻⁴ = a⁶' },
    '2-4': { correct: 'c', explanation: 'Only the variable has the negative exponent: 5x⁻² = 5 · (1/x²) = 5/x²' },
    '2-5': { correct: 'a', explanation: '(3x²y)² = 9x⁴y². Then ÷ (xy)² = ÷ x²y². Result: 9x⁴y² ÷ x²y² = 9x²' },

    // Topic 3: Scientific Notation & Radicals
    '3-1': { correct: 'b', explanation: '0.0000527 = 5.27 × 10⁻⁵ (move decimal 5 places right, so exponent is -5)' },
    '3-2': { correct: 'a', explanation: '(4 × 10⁵) × (3 × 10²) = 12 × 10⁷ = 1.2 × 10⁸' },
    '3-3': { correct: 'a', explanation: '√72 = √(36 × 2) = √36 × √2 = 6√2' },
    '3-4': { correct: 'a', explanation: '15 - 2√16 + 1 = 15 - 2(4) + 1 = 15 - 8 + 1 = 8' },
    '3-5': { correct: 'b', explanation: '(3 × 10⁻⁶) ÷ (5 × 10⁻⁸) = 0.6 × 10² = 60 times longer' },

    // Topic 4: Equivalent Expressions
    '4-1': { correct: 'a', explanation: 'GCF of 12 and 18 is 6. 12x + 18 = 6(2x + 3)' },
    '4-2': { correct: 'a', explanation: 'GCF is 4xy. 8x²y - 12xy² = 4xy(2x - 3y)' },
    '4-3': { correct: 'a', explanation: '(x + 4)(x - 3) = x² - 3x + 4x - 12 = x² + x - 12' },
    '4-4': { correct: 'a', explanation: '3(2x - 5) + 4(x + 2) = 6x - 15 + 4x + 8 = 10x - 7' },
    '4-5': { correct: 'a', explanation: '(2x - 5)(x + 3) = 2x² + 6x - 5x - 15 = 2x² + x - 15' },

    // Topic 5: Equations & Inequalities
    '5-1': { correct: 'a', explanation: '5(x - 2) + 3 = 2x + 5 → 5x - 10 + 3 = 2x + 5 → 5x - 7 = 2x + 5 → 3x = 12 → x = 4' },
    '5-2': { correct: 'c', explanation: '2(x + 4) = 2x + 8 → 2x + 8 = 2x + 8 → 8 = 8. True statement means infinitely many solutions.' },
    '5-3': { correct: 'b', explanation: '-2x + 5 < 11 → -2x < 6 → x > -3 (flip the sign when dividing by negative!)' },
    '5-4': { correct: 'c', explanation: 'x² = 81 means x = ±√81 = ±9. Remember both positive and negative solutions!' },
    '5-5': { correct: 'b', explanation: 'x³ = 125 means x = ∛125 = 5. Cube roots have only one real solution.' }
};

// Track current topic
let currentTopic = 1;
const totalTopics = 6;

// Track scores by topic
let topicScores = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0
};

// Track if quiz has been submitted
let quizSubmitted = false;

// Track which questions have been answered (locked)
let lockedQuestions = {};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to topic dots
    document.querySelectorAll('.topic-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const topic = parseInt(this.dataset.topic);
            if (topic && !quizSubmitted) {
                goToTopic(topic);
            } else if (quizSubmitted) {
                goToTopic(topic);
            }
        });
    });

    // Add click handlers to all options for immediate feedback
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault(); // Always prevent default to control radio manually
            e.stopPropagation();

            const radio = this.querySelector('input[type="radio"]');
            if (!radio) return;

            const questionId = radio.name.replace('q', '');

            // If this question is already locked, do nothing
            if (lockedQuestions[questionId]) {
                return;
            }

            if (!quizSubmitted) {
                radio.checked = true;
                checkAnswer(questionId, radio.value);
                updateProgress();
            }
        });
    });

    // Prevent direct radio button interaction completely
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        ['mousedown', 'click', 'keydown', 'keyup', 'keypress'].forEach(eventType => {
            radio.addEventListener(eventType, function(e) {
                e.preventDefault();
                e.stopPropagation();
            });
        });
    });

    updateProgress();
});

// Navigate to a specific topic
function goToTopic(topicNum) {
    // Hide all topics
    document.querySelectorAll('.content-card').forEach(card => {
        card.classList.remove('active');
    });

    // Show selected topic
    document.getElementById('topic' + topicNum).classList.add('active');

    // Update navigation dots
    document.querySelectorAll('.topic-dot').forEach(dot => {
        dot.classList.remove('active');
        if (parseInt(dot.dataset.topic) === topicNum) {
            dot.classList.add('active');
        }
    });

    currentTopic = topicNum;
    updateProgress();
}

// Navigate to next topic
function nextTopic() {
    if (currentTopic < totalTopics) {
        goToTopic(currentTopic + 1);
    }
}

// Navigate to previous topic
function prevTopic() {
    if (currentTopic > 1) {
        goToTopic(currentTopic - 1);
    }
}

// Check individual answer and provide feedback
function checkAnswer(questionId, selectedValue) {
    // Mark this question as locked
    lockedQuestions[questionId] = true;

    const answer = answers[questionId];
    const feedbackEl = document.getElementById('feedback-' + questionId);
    const questionBlock = document.querySelector(`[data-question="${questionId}"]`);
    const options = questionBlock.querySelectorAll('.option');
    const radioButtons = questionBlock.querySelectorAll('input[type="radio"]');

    // Lock all radio buttons for this question after selection
    radioButtons.forEach(radio => {
        radio.disabled = true;
        radio.parentElement.classList.add('locked');
    });

    // Reset option styling
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct-answer', 'wrong-answer');
    });

    // Mark selected option
    const selectedOption = questionBlock.querySelector(`input[value="${selectedValue}"]`).parentElement;
    selectedOption.classList.add('selected');

    if (selectedValue === answer.correct) {
        feedbackEl.textContent = '✓ Correct! ' + answer.explanation;
        feedbackEl.className = 'feedback show correct';
        questionBlock.classList.remove('incorrect');
        questionBlock.classList.add('correct');
        selectedOption.classList.add('correct-answer');
    } else {
        feedbackEl.textContent = '✗ Not quite. ' + answer.explanation;
        feedbackEl.className = 'feedback show incorrect';
        questionBlock.classList.remove('correct');
        questionBlock.classList.add('incorrect');
        selectedOption.classList.add('wrong-answer');

        // Also show the correct answer
        const correctOption = questionBlock.querySelector(`input[value="${answer.correct}"]`).parentElement;
        correctOption.classList.add('correct-answer');
    }
}

// Submit the entire quiz
function submitQuiz() {
    quizSubmitted = true;

    // Calculate scores for each topic
    for (let topic = 1; topic <= 5; topic++) {
        topicScores[topic] = 0;
        for (let q = 1; q <= 5; q++) {
            const questionId = `${topic}-${q}`;
            const selectedInput = document.querySelector(`input[name="q${questionId}"]:checked`);

            if (selectedInput && selectedInput.value === answers[questionId].correct) {
                topicScores[topic]++;
            }

            // Make sure feedback is shown for all questions
            if (selectedInput) {
                checkAnswer(questionId, selectedInput.value);
            }
        }
    }

    // Calculate total score
    const totalScore = Object.values(topicScores).reduce((a, b) => a + b, 0);
    const percentage = Math.round((totalScore / 25) * 100);

    // Update results page
    document.getElementById('totalScore').textContent = totalScore;
    document.getElementById('scorePercent').textContent = percentage + '%';

    // Update topic bars
    for (let topic = 1; topic <= 5; topic++) {
        const score = topicScores[topic];
        const bar = document.getElementById('bar-topic' + topic);
        const text = document.getElementById('score-topic' + topic);

        bar.style.width = (score / 5 * 100) + '%';
        text.textContent = score + '/5';

        // Color the bar based on score
        if (score >= 4) {
            bar.style.background = 'linear-gradient(90deg, #4CAF50, #8BC34A)';
        } else if (score >= 3) {
            bar.style.background = 'linear-gradient(90deg, #ff9800, #ffc107)';
        } else {
            bar.style.background = 'linear-gradient(90deg, #f44336, #ff5722)';
        }
    }

    // Generate recommendations
    const recommendations = document.getElementById('recommendations');
    const weakTopics = [];
    const topicNames = {
        1: 'Real Numbers',
        2: 'Laws of Exponents',
        3: 'Scientific Notation & Radicals',
        4: 'Equivalent Expressions',
        5: 'Equations & Inequalities'
    };

    for (let topic = 1; topic <= 5; topic++) {
        if (topicScores[topic] < 4) {
            weakTopics.push(topicNames[topic]);
        }
    }

    if (weakTopics.length === 0) {
        recommendations.className = 'recommendations perfect';
        recommendations.innerHTML = `
            <h4>Excellent Work!</h4>
            <p>You've demonstrated mastery across all topics! You're well-prepared for what's ahead.</p>
        `;
    } else {
        recommendations.innerHTML = `
            <h4>Areas to Review</h4>
            <p>Consider reviewing these topics before moving on:</p>
            <ul>
                ${weakTopics.map(topic => `<li>${topic}</li>`).join('')}
            </ul>
        `;
    }

    // Mark topic dots as completed based on scores
    document.querySelectorAll('.topic-dot').forEach(dot => {
        const topic = parseInt(dot.dataset.topic);
        if (topic && topic <= 5 && topicScores[topic] >= 4) {
            dot.classList.add('completed');
        }
    });

    // Go to results page
    goToTopic(6);
    updateProgress();
}

// Retry the quiz
function retryQuiz() {
    quizSubmitted = false;
    lockedQuestions = {}; // Reset locked questions

    // Reset all scores
    for (let topic = 1; topic <= 5; topic++) {
        topicScores[topic] = 0;
    }

    // Clear all selections and feedback, and re-enable radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
        radio.disabled = false;
        radio.parentElement.classList.remove('locked');
    });

    document.querySelectorAll('.feedback').forEach(feedback => {
        feedback.className = 'feedback';
        feedback.textContent = '';
    });

    document.querySelectorAll('.question-block').forEach(block => {
        block.classList.remove('correct', 'incorrect');
    });

    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected', 'correct-answer', 'wrong-answer');
    });

    document.querySelectorAll('.topic-dot').forEach(dot => {
        dot.classList.remove('completed');
    });

    // Go back to first topic
    goToTopic(1);
    updateProgress();
}

// Update progress bar
function updateProgress() {
    let answeredCount = 0;

    for (let topic = 1; topic <= 5; topic++) {
        for (let q = 1; q <= 5; q++) {
            const questionId = `${topic}-${q}`;
            const selectedInput = document.querySelector(`input[name="q${questionId}"]:checked`);
            if (selectedInput) {
                answeredCount++;
            }
        }
    }

    const percentage = Math.round((answeredCount / 25) * 100);
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('progressText').textContent = percentage + '%';
}
