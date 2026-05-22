// ==================== GAME DATA ====================
const WORLDS = [
    {
        id: 'brainrot',
        name: '🧠 Brainrot World',
        description: 'Silly, funny, and totally random writing challenges!',
        icon: '🤪',
        color: '#a8e6cf',
        levels: [
            {
                id: 'b1',
                number: 1,
                title: '67 Skibidi Story',
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: 'Write a funny story about a toilet that can talk! It wants to be a famous singer. What happens? 🎤🚽',
                hint: 'Make it silly! What songs would a toilet sing?'
            },
            {
                id: 'b2',
                number: 2,
                title: 'Ohio Adventure',
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: 'You wake up in Ohio and everything is... weird. Describe your day! What strange things do you see? 🌽👽',
                hint: 'Use lots of funny descriptions!'
            },
            {
                id: 'b3',
                number: 3,
                title: 'Sigma Grindset',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: 'Write about a character who is super confident and does everything in the most extra way possible. What do they eat for breakfast? How do they walk to school? 💪✨',
                hint: 'Think about what makes someone "extra"!'
            },
            {
                id: 'b4',
                number: 4,
                title: 'Rizz Master',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: 'Your character has the best "rizz" (charm) in the world. Write a story about how they convince the principal to make every day pizza day! 🍕😎',
                hint: 'How would YOU convince someone?'
            },
            {
                id: 'b5',
                number: 5,
                title: 'Brainrot Boss Battle',
                difficulty: 'Hard',
                xp: 150,
                gems: 15,
                prompt: 'Combine THREE brainrot things into one EPIC story: A sigma toilet with rizz who lives in Ohio and wants to be the president of the world! 🌍🚽✨',
                hint: 'Go wild! The sillier, the better!'
            }
        ]
    },
    {
        id: 'kuromi',
        name: "💜 Kuromi's World",
        description: 'Cute, creative, and a little bit mischievous writing!',
        icon: '🖤',
        color: '#7b2cbf',
        levels: [
            {
                id: 'k1',
                number: 1,
                title: "Kuromi's Diary",
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: "Write a diary entry as Kuromi! What does she do all day? Does she plan mischief or just chill? What's her favorite snack? 🖤💜",
                hint: 'Think about what makes Kuromi special - she\'s cute but mischievous!'
            },
            {
                id: 'k2',
                number: 2,
                title: 'My Melody vs Kuromi',
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: "Kuromi and My Melody are having a competition! What are they competing at? Who wins? Write the story! 🎀🖤",
                hint: 'Maybe they compete at baking, dancing, or pranks?'
            },
            {
                id: 'k3',
                number: 3,
                title: 'Dark Castle Adventure',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: "Describe Kuromi's dream castle! What does it look like? What rooms does it have? Who visits? Is it spooky or cozy? 🏰✨",
                hint: 'Use lots of descriptive words - colors, shapes, feelings!'
            },
            {
                id: 'k4',
                number: 4,
                title: 'The Mischief Plan',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: "Kuromi wants to play a harmless prank on her friends. What does she do? Does it go right or wrong? Tell the story! 😈✨",
                hint: 'What\'s a funny but friendly prank?'
            },
            {
                id: 'k5',
                number: 5,
                title: 'Kuromi Queen Boss',
                difficulty: 'Hard',
                xp: 150,
                gems: 15,
                prompt: "Kuromi becomes Queen of the World for one day! What rules does she make? What happens? Is it amazing or chaotic? Write the full story! 👑🖤✨",
                hint: 'Be creative! What would YOU do if you were queen?'
            }
        ]
    },
    {
        id: 'gymnastics',
        name: '🤸 Gymnastics Galaxy',
        description: 'Flip, spin, and write your way to victory!',
        icon: '🏆',
        color: '#ffd700',
        levels: [
            {
                id: 'g1',
                number: 1,
                title: 'First Cartwheel',
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: "Write about doing your very first cartwheel! How did it feel? Were you scared? Excited? Did you fall? What did your coach say? 🤸‍♀️✨",
                hint: 'Describe the feelings in your tummy!'
            },
            {
                id: 'g2',
                number: 2,
                title: 'The Perfect Split',
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: "You've been practicing your splits every day. Today, you finally got it! Write about your journey and how it felt to succeed! 💪✨",
                hint: 'Talk about the hard work and the victory!'
            },
            {
                id: 'g3',
                number: 3,
                title: 'Competition Day',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: "It's your first gymnastics competition! Describe everything - your sparkly leotard, the crowd cheering, your routine, and how you felt! Did you win? 🏅✨",
                hint: 'Use all your senses - what did you see, hear, feel?'
            },
            {
                id: 'g4',
                number: 4,
                title: 'Gymnastics Superpower',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: "What if your gymnastics skills gave you a superpower? What would it be? How would you use it to help people? Write the superhero story! 🦸‍♀️✨",
                hint: 'Be creative! What superpower connects to gymnastics?'
            },
            {
                id: 'g5',
                number: 5,
                title: 'Olympic Dreams Boss',
                difficulty: 'Hard',
                xp: 150,
                gems: 15,
                prompt: "You're at the Olympics! Write about your gold medal routine from start to finish - the music, the moves, the crowd going wild, and your feelings when you stick the landing! 🥇🤸‍♀️🎉",
                hint: 'Make it EPIC! Use exciting words!'
            }
        ]
    },
    {
        id: 'creative',
        name: '🌈 Creative Cosmos',
        description: 'Free writing with awesome prompts!',
        icon: '🎨',
        color: '#ff6b9d',
        levels: [
            {
                id: 'c1',
                number: 1,
                title: 'My Pet Dragon',
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: "You find a tiny dragon in your backyard! What does it look like? What do you name it? What adventures do you go on together? 🐉✨",
                hint: 'Describe the dragon\'s colors, size, and personality!'
            },
            {
                id: 'c2',
                number: 2,
                title: 'The Magic Backpack',
                difficulty: 'Easy',
                xp: 50,
                gems: 5,
                prompt: "Your backpack can produce anything you want! What do you pull out? Does it cause trouble? Write the story! 🎒✨",
                hint: 'What would be awesome AND funny to pull out?'
            },
            {
                id: 'c3',
                number: 3,
                title: 'My Secret Hideout',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: "Describe your perfect secret hideout! Where is it? What does it look like inside? What cool things do you have there? Who gets to visit? 🏠✨",
                hint: 'Use LOTS of details - colors, furniture, secret passages!'
            },
            {
                id: 'c4',
                number: 4,
                title: 'The Talking Animal',
                difficulty: 'Medium',
                xp: 75,
                gems: 8,
                prompt: "One day, animals start talking! You can understand them. What's the first thing they say? What do you learn about their secret lives? 🐱🐶🦜",
                hint: 'What funny things would pets say about their owners?'
            },
            {
                id: 'c5',
                number: 5,
                title: 'Space Adventure Boss',
                difficulty: 'Hard',
                xp: 150,
                gems: 15,
                prompt: "You're on a spaceship exploring a new planet! Describe the planet, the aliens you meet, and your adventure. Do you make friends or fight space monsters? 🚀👽🌍",
                hint: 'Create an amazing alien world with colors, creatures, and adventures!'
            }
        ]
    }
];

const BADGES = [
    { id: 'first_words', icon: '✍️', name: 'First Words', description: 'Write your first story', condition: 'totalWords > 0' },
    { id: 'level_5', icon: '🌟', name: 'Rising Star', description: 'Reach level 5', condition: 'level >= 5' },
    { id: 'level_10', icon: '⭐', name: 'Super Star', description: 'Reach level 10', condition: 'level >= 10' },
    { id: 'level_20', icon: '💫', name: 'Mega Star', description: 'Reach level 20', condition: 'level >= 20' },
    { id: 'word_100', icon: '📝', name: 'Word Warrior', description: 'Write 100 words', condition: 'totalWords >= 100' },
    { id: 'word_500', icon: '📚', name: 'Book Worm', description: 'Write 500 words', condition: 'totalWords >= 500' },
    { id: 'word_1000', icon: '📖', name: 'Author', description: 'Write 1,000 words', condition: 'totalWords >= 1000' },
    { id: 'word_5000', icon: '🏆', name: 'Master Author', description: 'Write 5,000 words', condition: 'totalWords >= 5000' },
    { id: 'complete_world', icon: '🌍', name: 'World Explorer', description: 'Complete a full world', condition: 'completedWorlds >= 1' },
    { id: 'complete_all', icon: '👑', name: 'Champion', description: 'Complete all worlds', condition: 'completedWorlds >= 4' },
    { id: 'streak_3', icon: '🔥', name: 'On Fire!', description: '3 day streak', condition: 'streak >= 3' },
    { id: 'streak_7', icon: '🌋', name: 'Unstoppable!', description: '7 day streak', condition: 'streak >= 7' },
    { id: 'rich', icon: '💎', name: 'Gem Collector', description: 'Collect 100 gems', condition: 'gems >= 100' },
    { id: 'gymnast', icon: '🤸', name: 'Gymnast', description: 'Complete Gymnastics World', condition: 'completedWorldsGym >= 1' },
    { id: 'kuromi_fan', icon: '🖤', name: 'Kuromi Fan', description: 'Complete Kuromi World', condition: 'completedWorldsKuromi >= 1' },
    { id: 'brainrot_king', icon: '🤪', name: 'Brainrot King', description: 'Complete Brainrot World', condition: 'completedWorldsBrain >= 1' }
];

const TITLES = [
    { level: 1, title: 'Writing Newbie' },
    { level: 3, title: 'Word Explorer' },
    { level: 5, title: 'Story Starter' },
    { level: 8, title: 'Creative Kid' },
    { level: 10, title: 'Brainrot Writer' },
    { level: 15, title: 'Kuromi Scribe' },
    { level: 20, title: 'Gymnastics Poet' },
    { level: 25, title: 'Story Ninja' },
    { level: 30, title: 'Word Warrior' },
    { level: 40, title: 'Writing Wizard' },
    { level: 50, title: 'Master Author' }
];

const LEADERBOARD_DATA = [
    { name: 'AlexStar', avatar: '👑', title: 'Master Author', level: 35, xp: 3200 },
    { name: 'GymnastGirl', avatar: '🤸', title: 'Gymnastics Poet', level: 28, xp: 2450 },
    { name: 'KuromiFan99', avatar: '🖤', title: 'Kuromi Scribe', level: 22, xp: 1800 },
    { name: 'BrainrotKid', avatar: '🤪', title: 'Brainrot Writer', level: 18, xp: 1500 },
    { name: 'StoryQueen', avatar: '✨', title: 'Creative Kid', level: 15, xp: 1200 },
    { name: 'WordNinja', avatar: '🥷', title: 'Story Ninja', level: 12, xp: 950 },
    { name: 'BookWorm', avatar: '🐛', title: 'Word Explorer', level: 10, xp: 780 },
    { name: 'NewWriter', avatar: '📝', title: 'Writing Newbie', level: 5, xp: 350 }
];

// ==================== GAME STATE ====================
let gameState = {
    playerName: '',
    level: 1,
    xp: 0,
    gems: 0,
    streak: 0,
    totalWords: 0,
    completedLevels: [],
    earnedBadges: [],
    currentWorld: null,
    currentLevel: null,
    timer: null,
    timerInterval: null,
    achievements: [],
    lastVisit: null
};

// ==================== UTILITY FUNCTIONS ====================
function getLevelThreshold(level) {
    return Math.floor(100 * Math.pow(1.2, level - 1));
}

function getTitle(level) {
    for (let i = TITLES.length - 1; i >= 0; i--) {
        if (level >= TITLES[i].level) {
            return TITLES[i].title;
        }
    }
    return TITLES[0].title;
}

function saveGameState() {
    localStorage.setItem('kuromiWritingGame', JSON.stringify(gameState));
}

function loadGameState() {
    const saved = localStorage.getItem('kuromiWritingGame');
    if (saved) {
        const loaded = JSON.parse(saved);
        gameState = { ...gameState, ...loaded };
        updateStreak();
    }
}

function updateStreak() {
    const today = new Date().toDateString();
    const lastVisit = gameState.lastVisit;
    
    if (lastVisit) {
        const lastDate = new Date(lastVisit);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            // Consecutive day
        } else if (diffDays > 1) {
            gameState.streak = 0;
        }
    }
    
    gameState.lastVisit = today;
    saveGameState();
}

function addXP(amount) {
    gameState.xp += amount;
    const threshold = getLevelThreshold(gameState.level);
    
    if (gameState.xp >= threshold) {
        gameState.xp -= threshold;
        gameState.level++;
        showLevelUp();
    }
    
    saveGameState();
    updateHUD();
}

function addGems(amount) {
    gameState.gems += amount;
    saveGameState();
    updateHUD();
}

function updateWordCount(text) {
    const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
    gameState.totalWords += words;
    document.getElementById('word-count').textContent = `${words} words`;
    document.getElementById('char-count').textContent = `${text.length} characters`;
    saveGameState();
}

// ==================== PARTICLES ====================
function createParticles() {
    const container = document.getElementById('particles');
    const emojis = ['✨', '⭐', '🌟', '💫', '🖤', '💜', '🤸', '🎪', '🎨'];
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${10 + Math.random() * 20}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        container.appendChild(particle);
    }
}

function createFireworks(container) {
    const colors = ['#ffd700', '#ff6b9d', '#7b2cbf', '#a8e6cf', '#ff8b94'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.background = colors[Math.floor(Math.random() * colors.length)];
            firework.style.left = `${50 + (Math.random() - 0.5) * 60}%`;
            firework.style.top = `${50 + (Math.random() - 0.5) * 60}%`;
            firework.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
            firework.style.setProperty('--ty', `${(Math.random() - 0.5) * 200}px`);
            container.appendChild(firework);
            
            setTimeout(() => firework.remove(), 1000);
        }, i * 50);
    }
}

// ==================== SCREEN MANAGEMENT ====================
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ==================== LOADING SCREEN ====================
function initLoading() {
    const loadingTexts = [
        'Loading brainrot energy...',
        'Training with Kuromi...',
        'Stretching for gymnastics...',
        'Warming up creative muscles...',
        'Almost ready to write!'
    ];
    
    let textIndex = 0;
    const textElement = document.querySelector('.loading-text');
    
    setInterval(() => {
        textIndex = (textIndex + 1) % loadingTexts.length;
        textElement.textContent = loadingTexts[textIndex];
    }, 500);
    
    setTimeout(() => {
        showScreen('login-screen');
        createFloatingStars();
    }, 2500);
}

function createFloatingStars() {
    const container = document.getElementById('login-stars');
    const stars = ['⭐', '✨', '💫', '🌟', '🖤', '💜', '✨'];
    
    for (let i = 0; i < 30; i++) {
        const star = document.createElement('div');
        star.className = 'floating-star';
        star.textContent = stars[Math.floor(Math.random() * stars.length)];
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDuration = `${2 + Math.random() * 3}s`;
        star.style.animationDelay = `${Math.random() * 3}s`;
        container.appendChild(star);
    }
}

// ==================== LOGIN SCREEN ====================
function initLogin() {
    const startBtn = document.getElementById('start-btn');
    const nameInput = document.getElementById('player-name');
    
    nameInput.addEventListener('input', () => {
        startBtn.disabled = nameInput.value.trim().length === 0;
    });
    
    startBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            gameState.playerName = name;
            gameState.streak = 1;
            gameState.lastVisit = new Date().toDateString();
            saveGameState();
            showScreen('game-screen');
            initGame();
        }
    });
    
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && nameInput.value.trim()) {
            startBtn.click();
        }
    });
}

// ==================== GAME SCREEN ====================
function initGame() {
    updateHUD();
    renderWorlds();
    renderBadges();
    renderLeaderboard();
    updateProfile();
    initTabs();
    initChallengeModal();
}

function updateHUD() {
    document.getElementById('hud-name').textContent = gameState.playerName;
    document.getElementById('hud-level').textContent = gameState.level;
    document.getElementById('hud-title').textContent = getTitle(gameState.level);
    
    const threshold = getLevelThreshold(gameState.level);
    const percentage = (gameState.xp / threshold) * 100;
    document.getElementById('xp-fill').style.width = `${percentage}%`;
    document.getElementById('xp-text').textContent = `${gameState.xp} / ${threshold}`;
    
    document.getElementById('gems-count').textContent = gameState.gems;
    document.getElementById('streak-count').textContent = gameState.streak;
}

function initTabs() {
    const tabs = document.querySelectorAll('.nav-tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

// ==================== WORLDS & LEVELS ====================
function renderWorlds() {
    const container = document.getElementById('worlds-container');
    container.innerHTML = '';
    
    WORLDS.forEach(world => {
        const worldCard = document.createElement('div');
        worldCard.className = 'world-card';
        
        // Calculate progress
        const completedInWorld = world.levels.filter(l => 
            gameState.completedLevels.includes(l.id)
        ).length;
        const progress = (completedInWorld / world.levels.length) * 100;
        const isComplete = completedInWorld === world.levels.length;
        
        worldCard.innerHTML = `
            <div class="world-header">
                <div class="world-icon">${world.icon}</div>
                <div class="world-info">
                    <h3>${world.name}</h3>
                    <p>${world.description}</p>
                </div>
            </div>
            <div class="world-progress">
                <div class="world-progress-bar">
                    <div class="world-progress-fill" style="width: ${progress}%"></div>
                </div>
                <span class="world-progress-text">${completedInWorld}/${world.levels.length}</span>
            </div>
            <div class="levels-grid">
                ${world.levels.map(level => {
                    const isCompleted = gameState.completedLevels.includes(level.id);
                    const isLocked = !isCompleted && !isLevelUnlocked(world, level);
                    const isCurrent = !isCompleted && !isLocked;
                    
                    let cardClass = 'level-card';
                    if (isCompleted) cardClass += ' completed';
                    else if (isLocked) cardClass += ' locked';
                    else cardClass += ' current';
                    
                    const statusIcon = isCompleted ? '✅' : isLocked ? '🔒' : '🎯';
                    
                    return `
                        <div class="${cardClass}" data-level-id="${level.id}" data-world-id="${world.id}"
                            ${isLocked ? 'title="Complete previous level to unlock!"' : ''}>
                            <div class="level-status">${statusIcon}</div>
                            <div class="level-number">${level.number}</div>
                            <div class="level-title">${level.title}</div>
                            <div class="level-reward">+${level.xp} XP</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        
        container.appendChild(worldCard);
    });
    
    // Add click handlers
    document.querySelectorAll('.level-card:not(.locked)').forEach(card => {
        card.addEventListener('click', () => {
            const levelId = card.dataset.levelId;
            const worldId = card.dataset.worldId;
            openChallenge(worldId, levelId);
        });
    });
}

function isLevelUnlocked(world, level) {
    const levelIndex = world.levels.findIndex(l => l.id === level.id);
    if (levelIndex === 0) return true;
    
    // Check if all previous levels are completed
    for (let i = 0; i < levelIndex; i++) {
        if (!gameState.completedLevels.includes(world.levels[i].id)) {
            return false;
        }
    }
    return true;
}

// ==================== CHALLENGE MODAL ====================
function initChallengeModal() {
    document.getElementById('close-challenge').addEventListener('click', closeChallenge);
    document.getElementById('save-draft').addEventListener('click', saveDraft);
    document.getElementById('submit-writing').addEventListener('click', submitWriting);
    
    document.getElementById('writing-area').addEventListener('input', (e) => {
        updateWordCount(e.target.value);
    });
}

function openChallenge(worldId, levelId) {
    const world = WORLDS.find(w => w.id === worldId);
    const level = world.levels.find(l => l.id === levelId);
    
    gameState.currentWorld = world;
    gameState.currentLevel = level;
    
    document.getElementById('challenge-world').textContent = world.name;
    document.getElementById('challenge-difficulty').textContent = level.difficulty;
    document.getElementById('challenge-title').textContent = level.title;
    document.getElementById('challenge-xp').textContent = level.xp;
    document.getElementById('challenge-gems').textContent = level.gems;
    
    const promptHtml = `
        <h3>📝 Your Challenge:</h3>
        <p>${level.prompt}</p>
        ${level.hint ? `<p style="margin-top: 15px; color: var(--text-secondary); font-style: italic;">💡 Hint: ${level.hint}</p>` : ''}
    `;
    document.getElementById('challenge-prompt').innerHTML = promptHtml;
    
    document.getElementById('writing-area').value = '';
    document.getElementById('word-count').textContent = '0 words';
    document.getElementById('char-count').textContent = '0 characters';
    
    startTimer(600); // 10 minutes
    
    document.getElementById('challenge-modal').classList.add('active');
}

function closeChallenge() {
    stopTimer();
    document.getElementById('challenge-modal').classList.remove('active');
    gameState.currentWorld = null;
    gameState.currentLevel = null;
}

function startTimer(seconds) {
    gameState.timer = seconds;
    updateTimerDisplay();
    
    gameState.timerInterval = setInterval(() => {
        gameState.timer--;
        updateTimerDisplay();
        
        if (gameState.timer <= 0) {
            stopTimer();
            submitWriting();
        }
    }, 1000);
}

function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timer / 60);
    const seconds = gameState.timer % 60;
    document.getElementById('timer-text').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    const timerElement = document.getElementById('challenge-timer');
    if (gameState.timer <= 60) {
        timerElement.style.background = 'rgba(233, 69, 96, 0.2)';
        timerElement.style.border = '2px solid var(--kuromi-dark-pink)';
    } else {
        timerElement.style.background = 'var(--bg-dark)';
        timerElement.style.border = 'none';
    }
}

function saveDraft() {
    const text = document.getElementById('writing-area').value;
    if (text.trim()) {
        localStorage.setItem(`draft_${gameState.currentLevel.id}`, text);
        alert('💾 Draft saved! You can come back later to finish it!');
    }
}

function submitWriting() {
    stopTimer();
    
    const text = document.getElementById('writing-area').value;
    if (!text.trim()) {
        alert('✍️ Please write something first!');
        return;
    }
    
    const wordCount = text.trim().split(/\s+/).filter(w => w.length > 0).length;
    
    // Add XP and gems
    addXP(gameState.currentLevel.xp);
    addGems(gameState.currentLevel.gems);
    gameState.totalWords += wordCount;
    
    // Mark level as complete
    if (!gameState.completedLevels.includes(gameState.currentLevel.id)) {
        gameState.completedLevels.push(gameState.currentLevel.id);
    }
    
    // Add achievement
    gameState.achievements.unshift({
        type: 'level_complete',
        title: `Completed ${gameState.currentLevel.title}`,
        date: new Date().toLocaleDateString(),
        icon: '✨'
    });
    
    saveGameState();
    
    // Show completion modal
    showCompletion(wordCount);
    
    closeChallenge();
}

// ==================== COMPLETION MODAL ====================
function showCompletion(wordCount) {
    const modal = document.getElementById('complete-modal');
    
    document.getElementById('complete-xp').textContent = `+${gameState.currentLevel.xp}`;
    document.getElementById('complete-words').textContent = wordCount;
    document.getElementById('complete-gems').textContent = `+${gameState.currentLevel.gems}`;
    
    // Check for new badges
    const newBadges = checkNewBadges();
    const badgesContainer = document.getElementById('new-badges');
    
    if (newBadges.length > 0) {
        badgesContainer.innerHTML = `
            <h3>🎉 New Badges Earned!</h3>
            ${newBadges.map(badge => `
                <div class="new-badge-item">
                    <span style="font-size: 2rem;">${badge.icon}</span>
                    <span><strong>${badge.name}</strong></span>
                </div>
            `).join('')}
        `;
    } else {
        badgesContainer.innerHTML = '';
    }
    
    modal.classList.add('active');
    
    // Animate stars
    setTimeout(() => {
        document.querySelectorAll('.star').forEach((star, i) => {
            setTimeout(() => star.classList.add('animate'), i * 300);
        });
    }, 300);
    
    document.getElementById('continue-btn').onclick = () => {
        modal.classList.remove('active');
        document.querySelectorAll('.star').forEach(star => star.classList.remove('animate'));
        renderWorlds();
        renderBadges();
        updateProfile();
    };
}

// ==================== LEVEL UP MODAL ====================
function showLevelUp() {
    const modal = document.getElementById('levelup-modal');
    
    document.getElementById('new-level').textContent = gameState.level;
    
    const rewards = document.getElementById('levelup-rewards');
    const gemsReward = 10 + (gameState.level * 2);
    gameState.gems += gemsReward;
    
    rewards.innerHTML = `
        <h3>🎁 Rewards Unlocked!</h3>
        <div class="reward-item">💎 +${gemsReward} Gems</div>
        <div class="reward-item">✨ New Title: ${getTitle(gameState.level)}</div>
    `;
    
    modal.classList.add('active');
    
    const fireworksContainer = document.getElementById('fireworks');
    fireworksContainer.innerHTML = '';
    createFireworks(fireworksContainer);
    
    document.getElementById('levelup-continue').onclick = () => {
        modal.classList.remove('active');
        updateHUD();
    };
}

// ==================== BADGES ====================
function renderBadges() {
    const container = document.getElementById('badges-grid');
    container.innerHTML = '';
    
    BADGES.forEach(badge => {
        const earned = checkBadgeCondition(badge);
        const wasEarned = gameState.earnedBadges.includes(badge.id);
        
        if (earned && !wasEarned) {
            gameState.earnedBadges.push(badge.id);
            saveGameState();
        }
        
        const badgeCard = document.createElement('div');
        badgeCard.className = `badge-card ${earned ? 'earned' : ''}`;
        badgeCard.innerHTML = `
            <span class="badge-icon">${badge.icon}</span>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-desc">${badge.description}</div>
        `;
        
        container.appendChild(badgeCard);
    });
}

function checkBadgeCondition(badge) {
    const condition = badge.condition;
    
    if (condition.includes('level >=')) {
        const level = parseInt(condition.split('>=')[1]);
        return gameState.level >= level;
    }
    if (condition.includes('totalWords >=')) {
        const words = parseInt(condition.split('>=')[1]);
        return gameState.totalWords >= words;
    }
    if (condition.includes('gems >=')) {
        const gems = parseInt(condition.split('>=')[1]);
        return gameState.gems >= gems;
    }
    if (condition.includes('streak >=')) {
        const streak = parseInt(condition.split('>=')[1]);
        return gameState.streak >= streak;
    }
    if (condition.includes('completedWorlds >=')) {
        const worlds = countCompletedWorlds();
        const required = parseInt(condition.split('>=')[1]);
        return worlds >= required;
    }
    if (condition.includes('completedWorldsGym')) {
        return isWorldComplete('gymnastics');
    }
    if (condition.includes('completedWorldsKuromi')) {
        return isWorldComplete('kuromi');
    }
    if (condition.includes('completedWorldsBrain')) {
        return isWorldComplete('brainrot');
    }
    if (condition === 'totalWords > 0') {
        return gameState.totalWords > 0;
    }
    
    return false;
}

function countCompletedWorlds() {
    return WORLDS.filter(world => 
        world.levels.every(level => gameState.completedLevels.includes(level.id))
    ).length;
}

function isWorldComplete(worldId) {
    const world = WORLDS.find(w => w.id === worldId);
    return world.levels.every(level => gameState.completedLevels.includes(level.id));
}

function checkNewBadges() {
    return BADGES.filter(badge => {
        const earned = checkBadgeCondition(badge);
        const wasEarned = gameState.earnedBadges.includes(badge.id);
        return earned && !wasEarned;
    });
}

// ==================== LEADERBOARD ====================
function renderLeaderboard() {
    const container = document.getElementById('leaderboard-list');
    container.innerHTML = '';
    
    const allPlayers = [...LEADERBOARD_DATA];
    
    // Add current player
    const playerEntry = {
        name: gameState.playerName,
        avatar: '🌻',
        title: getTitle(gameState.level),
        level: gameState.level,
        xp: gameState.xp + (gameState.level * 100)
    };
    allPlayers.push(playerEntry);
    
    // Sort by XP
    allPlayers.sort((a, b) => b.xp - a.xp);
    
    allPlayers.forEach((player, index) => {
        const isCurrentPlayer = player.name === gameState.playerName;
        const rank = index + 1;
        
        const item = document.createElement('div');
        item.className = `leaderboard-item ${isCurrentPlayer ? 'current-player' : ''}`;
        item.innerHTML = `
            <div class="leaderboard-rank ${rank <= 3 ? 'top-3' : ''}">${rank}</div>
            <div class="leaderboard-avatar">${player.avatar}</div>
            <div class="leaderboard-info">
                <div class="leaderboard-name">${player.name} ${isCurrentPlayer ? '(You)' : ''}</div>
                <div class="leaderboard-title">${player.title}</div>
            </div>
            <div class="leaderboard-score">
                <div class="leaderboard-xp">${player.xp} XP</div>
                <div class="leaderboard-level">Level ${player.level}</div>
            </div>
        `;
        
        container.appendChild(item);
    });
}

// ==================== PROFILE ====================
function updateProfile() {
    document.getElementById('profile-level').textContent = gameState.level;
    document.getElementById('profile-total-xp').textContent = 
        gameState.xp + (gameState.level * 100);
    document.getElementById('profile-levels').textContent = gameState.completedLevels.length;
    document.getElementById('profile-badges').textContent = gameState.earnedBadges.length;
    document.getElementById('profile-words').textContent = gameState.totalWords;
    
    const achievementsList = document.getElementById('achievements-list');
    if (gameState.achievements.length === 0) {
        achievementsList.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Complete levels to see your achievements here! ✨</p>';
    } else {
        achievementsList.innerHTML = gameState.achievements.slice(0, 10).map(ach => `
            <div class="achievement-item">
                <span class="achievement-icon">${ach.icon}</span>
                <div class="achievement-info">
                    <div class="achievement-name">${ach.title}</div>
                    <div class="achievement-date">${ach.date}</div>
                </div>
            </div>
        `).join('');
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    loadGameState();
    createParticles();
    initLoading();
    initLogin();
});