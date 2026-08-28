// Quiz Game Data
const quizData = [
    {
        question: "Who's more dramatic?",
        answers: [
            { text: "Me 🙋", reaction: "Okay, fair. I'll take that one." },
            { text: "You 🙋", reaction: "Ha! Knew it." }
        ]
    },
    {
        question: "Who's more likely to forget important things?",
        answers: [
            { text: "I do 😅", reaction: "We're in this together!" },
            { text: "You do 😅", reaction: "That's why I remind you!" }
        ]
    },
    {
        question: "Who annoys the other more?",
        answers: [
            { text: "Obviously me", reaction: "I love you anyway." },
            { text: "Obviously you", reaction: "You wouldn't change me!" }
        ]
    }
];

// Matching Game Data
const rakhiEmojis = ['🌸', '🎀', '💝'];
let matchingCards = [];
let matchedPairs = 0;

// Slideshow
let currentSlide = 0;

// Initialize on page load
window.addEventListener('load', () => {
    initializeQuiz();
    initializeMatchingGame();
    initializeRakhiGame();
    showSlide(0);
});

// Quiz Functions
function initializeQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    quizContainer.innerHTML = '';
    
    quizData.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        
        let answersHTML = `<h4>${q.question}</h4>`;
        q.answers.forEach((a, aIndex) => {
            answersHTML += `
                <div class="quiz-answer" onclick="selectAnswer(${index}, ${aIndex}, this)">
                    ${a.text}
                </div>
            `;
        });
        
        questionDiv.innerHTML = answersHTML;
        quizContainer.appendChild(questionDiv);
    });
}

function selectAnswer(qIndex, aIndex, element) {
    // Remove previous selection
    element.parentElement.querySelectorAll('.quiz-answer').forEach(el => {
        if (!el.classList.contains('selected')) {
            el.classList.remove('selected');
        }
    });
    
    // Select this answer
    if (!element.classList.contains('selected')) {
        element.classList.add('selected');
        const originalText = element.textContent;
        
        // Show reaction after short delay
        setTimeout(() => {
            element.textContent = quizData[qIndex].answers[aIndex].reaction;
        }, 300);
        
        // Check if all answered
        setTimeout(() => checkAllAnswered(), 2000);
    }
}

function checkAllAnswered() {
    const allSelected = document.querySelectorAll('.quiz-answer.selected').length === quizData.length;
    if (allSelected) {
        document.getElementById('quizContainer').classList.add('hidden');
        document.getElementById('quizResult').classList.remove('hidden');
    }
}

// Matching Game Functions
function initializeMatchingGame() {
    const gameContainer = document.getElementById('matchingGame');
    matchingCards = [];
    matchedPairs = 0;
    selectedCards = [];
    
    // Create pairs
    const cards = [...rakhiEmojis, ...rakhiEmojis];
    cards.sort(() => Math.random() - 0.5);
    
    gameContainer.innerHTML = '';
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'matching-card';
        card.textContent = emoji;
        card.onclick = () => selectMatchingCard(index);
        gameContainer.appendChild(card);
        matchingCards.push(emoji);
    });
}

let selectedCards = [];
function selectMatchingCard(index) {
    const card = document.querySelectorAll('.matching-card')[index];
    
    if (card.classList.contains('matched')) return;
    if (selectedCards.length >= 2) return;
    
    card.style.backgroundColor = 'rgba(0,0,0,0.2)';
    selectedCards.push({ index, emoji: matchingCards[index] });
    
    if (selectedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    if (selectedCards[0].emoji === selectedCards[1].emoji) {
        document.querySelectorAll('.matching-card')[selectedCards[0].index].classList.add('matched');
        document.querySelectorAll('.matching-card')[selectedCards[1].index].classList.add('matched');
        matchedPairs++;
        
        if (matchedPairs === rakhiEmojis.length) {
            setTimeout(() => {
                document.getElementById('matchingGame').classList.add('hidden');
                document.getElementById('matchingResult').classList.remove('hidden');
            }, 500);
        }
    } else {
        setTimeout(() => {
            document.querySelectorAll('.matching-card')[selectedCards[0].index].style.backgroundColor = '';
            document.querySelectorAll('.matching-card')[selectedCards[1].index].style.backgroundColor = '';
        }, 500);
    }
    selectedCards = [];
}

// Rakhi Game Functions
function initializeRakhiGame() {
    const gameContainer = document.getElementById('rakhiGame');
    const correctIndex = Math.floor(Math.random() * 9);
    
    gameContainer.innerHTML = '';
    for (let i = 0; i < 9; i++) {
        const rakhi = document.createElement('div');
        rakhi.className = 'rakhi-item';
        rakhi.textContent = '🌸';
        rakhi.onclick = () => selectRakhi(i, correctIndex, rakhi);
        gameContainer.appendChild(rakhi);
    }
}

function selectRakhi(clicked, correct, element) {
    if (clicked === correct) {
        element.classList.add('burst');
        element.style.animation = 'none';
        element.textContent = '💝';
        setTimeout(() => {
            document.getElementById('rakhiGame').classList.add('hidden');
            document.getElementById('rakhiResult').classList.remove('hidden');
        }, 500);
    } else {
        element.classList.add('found');
        // Add animation effect
        element.style.transform = 'scale(0.8) rotate(10deg)';
    }
}

// Slideshow Functions
function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    if (n >= slides.length) currentSlide = 0;
    if (n < 0) currentSlide = slides.length - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlide].classList.add('active');
}

function changeSlide(n) {
    currentSlide += n;
    showSlide(currentSlide);
}

// Gift Functions
function openGift(giftNumber) {
    const giftContent = document.getElementById(`gift${giftNumber}-content`);
    giftContent.classList.toggle('hidden');
}

// Playlist Toggle
function togglePlaylist() {
    const playlist = document.getElementById('playlist');
    playlist.classList.toggle('hidden');
}

// Navigation Functions
function scrollToNextSection() {
    window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
    });
}

function nextGameSection() {
    window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
    });
}