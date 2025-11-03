// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const getStartedBtn = document.getElementById('getStartedBtn');
const logoutBtn = document.getElementById('logoutBtn');
const saveMoodBtn = document.getElementById('saveMoodBtn');
const saveJournalBtn = document.getElementById('saveJournalBtn');
const sendMessageBtn = document.getElementById('sendMessageBtn');
const chatInput = document.getElementById('chatInput');
const chatContainer = document.getElementById('chatContainer');
const dashboard = document.getElementById('dashboard');
const hero = document.querySelector('.hero');
const moodOptions = document.querySelectorAll('.mood-option');
const journalEntry = document.querySelector('.journal-entry');
const breathingModal = document.getElementById('breathingModal');
const breathingCircle = document.getElementById('breathingCircle');
const breathingInstructions = document.getElementById('breathingInstructions');
const closeModalBtn = document.getElementById('closeModalBtn');
const breathingBtns = document.querySelectorAll('.breathing-btn');
const mindfulnessModal = document.getElementById('mindfulnessModal');
const closeMindfulnessBtn = document.getElementById('closeMindfulnessBtn');
const mindfulnessBtns = document.querySelectorAll('.mindfulness-btn');

// State variables
let currentMood = null;
let isLoggedIn = false;
let breathingInterval;

// Event Listeners
loginBtn.addEventListener('click', handleLogin);
signupBtn.addEventListener('click', handleSignup);
getStartedBtn.addEventListener('click', handleGetStarted);
logoutBtn.addEventListener('click', handleLogout);
saveMoodBtn.addEventListener('click', saveMood);
saveJournalBtn.addEventListener('click', saveJournal);
sendMessageBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
closeModalBtn.addEventListener('click', closeBreathingModal);
breathingBtns.forEach(btn => {
    btn.addEventListener('click', startBreathingExercise);
});
closeMindfulnessBtn.addEventListener('click', closeMindfulnessModal);
mindfulnessBtns.forEach(btn => {
    btn.addEventListener('click', showMindfulnessTips);
});

// Mood selection
moodOptions.forEach(option => {
    option.addEventListener('click', function() {
        moodOptions.forEach(opt => opt.style.backgroundColor = '');
        this.style.backgroundColor = '#e3f2fd';
        currentMood = this.getAttribute('data-mood');
    });
});

// Functions
function handleLogin() {
    isLoggedIn = true;
    showDashboard();
    showNotification('Successfully logged in!');
}

function handleSignup() {
    isLoggedIn = true;
    showDashboard();
    showNotification('Account created successfully!');
}

function handleGetStarted() {
    if (!isLoggedIn) {
        handleSignup();
    } else {
        showDashboard();
    }
}

function handleLogout() {
    isLoggedIn = false;
    hideDashboard();
    showNotification('You have been logged out.');
}

function showDashboard() {
    dashboard.style.display = 'block';
    hero.style.display = 'none';
    window.scrollTo(0, 0);
}

function hideDashboard() {
    dashboard.style.display = 'none';
    hero.style.display = 'block';
}

function saveMood() {
    if (!currentMood) {
        showNotification('Please select a mood first!', 'warning');
        return;
    }
    
    showNotification(`Your ${currentMood} mood has been saved!`);
    
    // Reset selection
    moodOptions.forEach(opt => opt.style.backgroundColor = '');
    currentMood = null;
}

function saveJournal() {
    const entry = journalEntry.value.trim();
    if (!entry) {
        showNotification('Please write something in your journal!', 'warning');
        return;
    }
    
    showNotification('Journal entry saved successfully!');
    journalEntry.value = '';
}

function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    chatInput.value = '';

    // Simulate AI response after a short delay
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessageToChat(response, 'bot');
    }, 1000);
}

function addMessageToChat(message, sender) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message');
    messageElement.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageElement.textContent = message;
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function generateAIResponse(userMessage) {
    // Simple response logic
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('anxious') || lowerMessage.includes('stress') || lowerMessage.includes('worried')) {
        return "I understand that you're feeling anxious. Try taking a few deep breaths. Inhale for 4 seconds, hold for 7, and exhale for 8. This can help calm your nervous system. Would you like to try a guided breathing exercise?";
    } else if (lowerMessage.includes('sad') || lowerMessage.includes('depressed') || lowerMessage.includes('down')) {
        return "I'm sorry you're feeling this way. Remember that emotions are temporary, and it's okay to not be okay. Would writing in your journal help process these feelings?";
    } else if (lowerMessage.includes('happy') || lowerMessage.includes('good') || lowerMessage.includes('great')) {
        return "I'm glad to hear you're feeling good! Celebrating positive moments is important for mental wellness.";
    } else if (lowerMessage.includes('sleep') || lowerMessage.includes('tired')) {
        return "Sleep issues can significantly impact mental health. Maintaining a consistent sleep schedule and creating a relaxing bedtime routine can help.";
    } else {
        return "Thank you for sharing. I'm here to listen and support you. How has this been affecting your daily life?";
    }
}

function startBreathingExercise() {
    breathingModal.style.display = 'flex';
    let cycle = 0;
    let isInhaling = true;
    
    breathingInterval = setInterval(() => {
        if (isInhaling) {
            breathingCircle.textContent = "Breathe In";
            breathingCircle.style.transform = "scale(1.5)";
            breathingInstructions.textContent = "Inhale for 4 seconds";
            isInhaling = false;
        } else {
            breathingCircle.textContent = "Breathe Out";
            breathingCircle.style.transform = "scale(1)";
            breathingInstructions.textContent = "Exhale for 8 seconds";
            isInhaling = true;
            cycle++;
        }
        
        if (cycle >= 3) {
            clearInterval(breathingInterval);
            setTimeout(() => {
                breathingInstructions.textContent = "Exercise complete! How do you feel?";
            }, 8000);
        }
    }, 4000);
}

function closeBreathingModal() {
    breathingModal.style.display = 'none';
    clearInterval(breathingInterval);
    breathingCircle.style.transform = "scale(1)";
    breathingCircle.textContent = "Breathe In";
    breathingInstructions.textContent = "Inhale for 4 seconds";
}

function showMindfulnessTips() {
    mindfulnessModal.style.display = 'flex';
}

function closeMindfulnessModal() {
    mindfulnessModal.style.display = 'none';
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = 'var(--radius)';
    notification.style.color = 'white';
    notification.style.zIndex = '1000';
    notification.style.boxShadow = 'var(--shadow)';
    notification.style.transition = 'opacity 0.3s';
    
    if (type === 'success') {
        notification.style.backgroundColor = 'var(--success)';
    } else if (type === 'warning') {
        notification.style.backgroundColor = 'var(--warning)';
        notification.style.color = 'var(--dark)';
    } else {
        notification.style.backgroundColor = 'var(--primary)';
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Check if user was previously logged in
    const previouslyLoggedIn = localStorage.getItem('mindmate_logged_in');
    if (previouslyLoggedIn) {
        isLoggedIn = true;
        showDashboard();
    }
});