const questions = [
    {
        question: "Is JavaScript a multithreaded language?",
        options: ["Yes", "No"],
        correctAnswer: "No",
        type: "radio"
    },
    {
        question: "Which of the variable data type is deprecated in JavaScript?",
        options: ["let", "const", "var", "None of the above"],
        correctAnswer: "var",
        type: "radio"
    },
    {
        question: "JavaScript is extensively used in which of these following domains? (Select all that apply)",
        options: ["Client-side scripting", "Server-side scripting", "Data scrapping", "Machine learning"],
        correctAnswer: ["Client-side scripting", "Server-side scripting"],
        type: "checkbox"
    },
    {
        question: "'...' what does this operator mean?",
        options: ["Spread operator", "Rest operator", "Both Rest & Spread but in different context", "None of the above"],
        correctAnswer: "Both Rest & Spread but in different context",
        type: "radio"
    },
   
    {
        question: "Can the 'this' keyword be used in arrow functions in the same way as regular functions?",
        options: ["Yes, 'this' behaves identically.", "No, 'this' is lexically scoped in arrow functions.", "Only when explicitly bound.", "Arrow functions do not have 'this'."],
        correctAnswer: "No, 'this' is lexically scoped in arrow functions.",
        type: "radio"
    },
    {
        question: "Can two Immediately Invoked Function Expressions (IIFEs) be used in the same JavaScript file without interfering with each other?",
        options: ["Yes, if they are properly separated.", "No, only one IIFE is allowed per file.", "Only if they use different variable names.", "Only if one is async."],
        correctAnswer: "Yes, if they are properly separated.",
        type: "radio"
    },
    {
        question: "Where are local variables and function calls typically stored in JavaScript's execution model?",
        options: ["Heap", "Stack", "Call Queue", "Event Loop"],
        correctAnswer: "Stack",
        type: "radio"
    },
    {
        question: "What does the 'window' object primarily represent in a browser environment?",
        options: ["The HTML document content.", "The browser window or tab itself.", "A specific HTML element.", "The browser's history."],
        correctAnswer: "The browser window or tab itself.",
        type: "radio"
    },
    {
        question: "Which method is used to select the first element that matches a specified CSS selector?",
        options: ["getElementById()", "getElementsByClassName()", "querySelector()", "querySelectorAll()"],
        correctAnswer: "querySelector()",
        type: "radio"
    },
    {
        question: "To dynamically add a new paragraph element with the text 'Hello World!' to the body of an HTML document, what two main steps are generally required?",
        options: [
            "Create the element, then append it to the body.",
            "Select the body, then set its innerHTML.",
            "Modify CSS, then refresh the page.",
            "Use document.write() directly."
        ],
        correctAnswer: "Create the element, then append it to the body.",
        type: "radio"
    },
    {
        question: "When an event occurs on an element, and it first travels down the DOM tree to the target element, what is this phase called?",
        options: ["Event Bubbling", "Event Capturing", "Event Delegation", "Event Propagation"],
        correctAnswer: "Event Capturing",
        type: "radio"
    },
    {
        question: "Which concept allows you to handle events on a parent element instead of attaching individual event listeners to many child elements?",
        options: ["Event Bubbling", "Event Capturing", "Event Delegation", "Event Throttling"],
        correctAnswer: "Event Delegation",
        type: "radio"
    },
    {
        question: "If an event listener is attached to a child element, and the same event type listener is also on its parent, which listener will fire first in the 'bubbling' phase?",
        options: ["The child element's listener", "The parent element's listener", "Both simultaneously", "Neither, unless 'stopPropagation' is used"],
        correctAnswer: "The child element's listener",
        type: "radio"
    },
    {
        question: "What is the primary role of the 'Event Loop' in JavaScript?",
        options: [
            "To execute all synchronous code immediately.",
            "To manage and prioritize tasks in the call stack and callback queue.",
            "To handle error logging and debugging.",
            "To compile JavaScript code into machine code."
        ],
        correctAnswer: "To manage and prioritize tasks in the call stack and callback queue.",
        type: "radio"
    },
    {
        question: "Which of the following best describes a JavaScript Promise?",
        options: [
            "A variable that holds an asynchronous value.",
            "An object representing the eventual completion or failure of an asynchronous operation.",
            "A synchronous function that returns immediately.",
            "A way to loop through an array asynchronously."
        ],
        correctAnswer: "An object representing the eventual completion or failure of an asynchronous operation.",
        type: "radio"
    },
    {
        question: "Which global function is commonly used for making network requests (e.g., fetching data from an API) in modern JavaScript?",
        options: ["XMLHttpRequest()", "axios()", "fetch()", "jQuery.ajax()"],
        correctAnswer: "fetch()",
        type: "radio"
    },
    {
        question: "What keyword is used inside an `async` function to wait for a Promise to resolve before continuing execution?",
        options: ["wait", "yield", "await", "defer"],
        correctAnswer: "await",
        type: "radio"
    },
    {
        question: "What is the purpose of the `map()` method in JavaScript arrays?",
        options: [
            "To filter elements based on a condition.",
            "To execute a function for each element in an array, without creating a new array.",
            "To create a new array by calling a provided function on every element in the calling array.",
            "To reduce the array to a single value."
        ],
        correctAnswer: "To create a new array by calling a provided function on every element in the calling array.",
        type: "radio"
    },
    {
        question: "Given `const person = { name: 'Alice', age: 30 };`, which of the following uses object destructuring correctly to extract `name` and `age`?",
        options: [
            "const { name, age } = person;",
            "const [ name, age ] = person;",
            "const name = person.name, age = person.age;",
            "person.destructure('name', 'age');"
        ],
        correctAnswer: "const { name, age } = person;",
        type: "radio"
    },
    {
        question: "Which of these are mechanisms for handling asynchronous operations in JavaScript? (Select all that apply)",
        options: ["Callbacks", "Promises", "Async/Await", "Synchronous Loops"],
        correctAnswer: ["Callbacks", "Promises", "Async/Await"],
        type: "checkbox"
    }
];

let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;

const quizQuestionsEl = document.getElementById('quiz-questions');
const navigationButtons = document.getElementById('navigation-buttons');
const previousBtn = document.getElementById('previous-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const resultContainer = document.getElementById('result-container');
const scoreSpan = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');
const restartBtn = document.getElementById('restart-btn');

// --- Functions ---

function loadQuestion() {
    const questionData = questions[currentQuestionIndex];
    quizQuestionsEl.innerHTML = `
        <section class="Questions">
            <h4>${currentQuestionIndex + 1}. ${questionData.question}</h4>
            <div class="options-container">
                ${questionData.options.map((option, index) => {
                    const inputType = questionData.type;
                    const inputName = `q${currentQuestionIndex}`;
                    const inputId = `q${currentQuestionIndex}_${index}`;
                    let checkedAttribute = '';

                    const savedAnswer = userAnswers[currentQuestionIndex];

                    if (inputType === 'radio' && savedAnswer === option) {
                        checkedAttribute = 'checked';
                    } else if (inputType === 'checkbox' && Array.isArray(savedAnswer) && savedAnswer.includes(option)) {
                        checkedAttribute = 'checked';
                    }

                    return `
                        <section class="options">
                            <label for="${inputId}">
                                <input type="${inputType}" id="${inputId}" name="${inputName}" value="${option}" ${checkedAttribute}>
                                ${option}
                            </label>
                        </section>
                    `;
                }).join('')}
            </div>
        </section>
    `;
    updateNavigationButtons();
}

function updateNavigationButtons() {
    previousBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = 'none';      // Hide Next button
        submitBtn.style.display = 'inline-block'; // Show Submit button
    } else {
        nextBtn.style.display = 'inline-block'; // Show Next button
        submitBtn.style.display = 'none';     // Hide Submit button
    }
}

function saveUserAnswer() {
    const questionData = questions[currentQuestionIndex];
    const inputName = `q${currentQuestionIndex}`;

    if (questionData.type === 'radio') {
        const selectedRadio = document.querySelector(`input[name="${inputName}"]:checked`);
        userAnswers[currentQuestionIndex] = selectedRadio ? selectedRadio.value : undefined;
    } else if (questionData.type === 'checkbox') {
        const selectedCheckboxes = Array.from(document.querySelectorAll(`input[name="${inputName}"]:checked`))
                                     .map(cb => cb.value);
        userAnswers[currentQuestionIndex] = selectedCheckboxes.length > 0 ? selectedCheckboxes : undefined;
    }
}

function calculateScore() {
    score = 0;
    let feedbackHtml = '';

    questions.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        let isCorrect = false;

        if (q.type === 'radio') {
            isCorrect = (userAnswer === q.correctAnswer);
        } else if (q.type === 'checkbox') {
            if (Array.isArray(userAnswer) && Array.isArray(q.correctAnswer) && userAnswer.length === q.correctAnswer.length) {
                isCorrect = q.correctAnswer.every(answer => userAnswer.includes(answer));
            }
        }

        if (isCorrect) {
            score++;
            feedbackHtml += `<p>Question ${index + 1}: Correct!</p>`;
        } else {
            let correctAnswerDisplay = Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer;
            let userAnswerDisplay = Array.isArray(userAnswer) ? (userAnswer.length > 0 ? userAnswer.join(', ') : 'No answer') : (userAnswer || 'No answer');

            feedbackHtml += `<p>Question ${index + 1}: Incorrect. Your answer: "${userAnswerDisplay}", Correct answer: "${correctAnswerDisplay}"</p>`;
        }
    });

    scoreSpan.textContent = `${score} / ${questions.length}`;
    feedbackEl.innerHTML = feedbackHtml;

    // Hide quiz elements and show result
    quizQuestionsEl.style.display = 'none';
    navigationButtons.style.display = 'none'; // Hide the whole navigation button container
    resultContainer.style.display = 'block';
}

function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    score = 0;
    quizQuestionsEl.style.display = 'block';
    navigationButtons.style.display = 'flex'; // Show navigation buttons again
    submitBtn.style.display = 'none'; // Ensure submit button is hidden on restart
    resultContainer.style.display = 'none';
    loadQuestion();
}

// --- Event Listeners ---

nextBtn.addEventListener('click', () => {
    saveUserAnswer();
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
});

previousBtn.addEventListener('click', () => {
    saveUserAnswer();
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
});

submitBtn.addEventListener('click', () => {
    saveUserAnswer(); // Save the answer for the last question first
    const confirmation = confirm("Are you sure you want to submit the quiz?"); 
    if (confirmation) {
        calculateScore();
    }
});

restartBtn.addEventListener('click', restartQuiz);

// --- Initial Load ---
loadQuestion();