// Base64 encoded hangman images (6 stages)
const HANGMAN_IMAGES = {
    0: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fef7e8' rx='20'/%3E%3Crect x='80' y='320' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='15' height='240' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='245' y='95' width='6' height='40' fill='%23C4A35A' rx='2'/%3E%3C/svg%3E",
    1: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fef7e8' rx='20'/%3E%3Crect x='80' y='320' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='15' height='240' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='245' y='95' width='6' height='40' fill='%23C4A35A' rx='2'/%3E%3Ccircle cx='248' cy='155' r='20' fill='%23F4C9A0' stroke='%238B5A2B' stroke-width='2'/%3E%3Ccircle cx='242' cy='152' r='2' fill='%232C1810'/%3E%3Ccircle cx='254' cy='152' r='2' fill='%232C1810'/%3E%3Cpath d='M242 162 Q248 158 254 162' stroke='%232C1810' stroke-width='2' fill='none'/%3E%3C/svg%3E",
    2: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fef7e8' rx='20'/%3E%3Crect x='80' y='320' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='15' height='240' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='245' y='95' width='6' height='40' fill='%23C4A35A' rx='2'/%3E%3Ccircle cx='248' cy='155' r='20' fill='%23F4C9A0' stroke='%238B5A2B' stroke-width='2'/%3E%3Ccircle cx='242' cy='152' r='2' fill='%232C1810'/%3E%3Ccircle cx='254' cy='152' r='2' fill='%232C1810'/%3E%3Cpath d='M242 162 Q248 158 254 162' stroke='%232C1810' stroke-width='2' fill='none'/%3E%3Crect x='245' y='175' width='6' height='70' fill='%234A7B4A' rx='2'/%3E%3C/svg%3E",
    3: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fef7e8' rx='20'/%3E%3Crect x='80' y='320' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='15' height='240' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='245' y='95' width='6' height='40' fill='%23C4A35A' rx='2'/%3E%3Ccircle cx='248' cy='155' r='20' fill='%23F4C9A0' stroke='%238B5A2B' stroke-width='2'/%3E%3Ccircle cx='242' cy='152' r='2' fill='%232C1810'/%3E%3Ccircle cx='254' cy='152' r='2' fill='%232C1810'/%3E%3Cpath d='M242 162 Q248 158 254 162' stroke='%232C1810' stroke-width='2' fill='none'/%3E%3Crect x='245' y='175' width='6' height='70' fill='%234A7B4A' rx='2'/%3E%3Cline x1='225' y1='195' x2='245' y2='210' stroke='%23F4C9A0' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E",
    4: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fef7e8' rx='20'/%3E%3Crect x='80' y='320' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='15' height='240' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='245' y='95' width='6' height='40' fill='%23C4A35A' rx='2'/%3E%3Ccircle cx='248' cy='155' r='20' fill='%23F4C9A0' stroke='%238B5A2B' stroke-width='2'/%3E%3Ccircle cx='242' cy='152' r='2' fill='%232C1810'/%3E%3Ccircle cx='254' cy='152' r='2' fill='%232C1810'/%3E%3Cpath d='M242 162 Q248 158 254 162' stroke='%232C1810' stroke-width='2' fill='none'/%3E%3Crect x='245' y='175' width='6' height='70' fill='%234A7B4A' rx='2'/%3E%3Cline x1='225' y1='195' x2='245' y2='210' stroke='%23F4C9A0' stroke-width='6' stroke-linecap='round'/%3E%3Cline x1='251' y1='210' x2='271' y2='195' stroke='%23F4C9A0' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E",
    5: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fef7e8' rx='20'/%3E%3Crect x='80' y='320' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='15' height='240' fill='%238B5A2B' rx='3'/%3E%3Crect x='140' y='80' width='120' height='15' fill='%238B5A2B' rx='3'/%3E%3Crect x='245' y='95' width='6' height='40' fill='%23C4A35A' rx='2'/%3E%3Ccircle cx='248' cy='155' r='20' fill='%23F4C9A0' stroke='%238B5A2B' stroke-width='2'/%3E%3Ccircle cx='242' cy='152' r='2' fill='%232C1810'/%3E%3Ccircle cx='254' cy='152' r='2' fill='%232C1810'/%3E%3Cpath d='M242 162 Q248 158 254 162' stroke='%232C1810' stroke-width='2' fill='none'/%3E%3Crect x='245' y='175' width='6' height='70' fill='%234A7B4A' rx='2'/%3E%3Cline x1='225' y1='195' x2='245' y2='210' stroke='%23F4C9A0' stroke-width='6' stroke-linecap='round'/%3E%3Cline x1='251' y1='210' x2='271' y2='195' stroke='%23F4C9A0' stroke-width='6' stroke-linecap='round'/%3E%3Cline x1='235' y1='245' x2='245' y2='225' stroke='%23F4C9A0' stroke-width='6' stroke-linecap='round'/%3E%3Cline x1='251' y1='225' x2='261' y2='245' stroke='%23F4C9A0' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E"
};

// HangmanGame class
class HangmanGame {
    constructor(wordList, hintsMap, maxWrong = 6) {
        this.wordList = wordList;
        this.hintsMap = hintsMap;
        this.maxWrong = maxWrong;
        this.currentWord = "";
        this.currentHint = "";
        this.guessedLetters = new Set();
        this.wrongCount = 0;
        this.gameActive = true;
        this.winFlag = false;
    }

    initNewGame() {
        const randomIndex = Math.floor(Math.random() * this.wordList.length);
        this.currentWord = this.wordList[randomIndex].toUpperCase();
        this.currentHint = this.hintsMap[this.currentWord] || "Mystery word awaits!";
        this.guessedLetters.clear();
        this.wrongCount = 0;
        this.gameActive = true;
        this.winFlag = false;
    }

    getMaskedWord() {
        let masked = "";
        for (let char of this.currentWord) {
            if (this.guessedLetters.has(char)) {
                masked += char + " ";
            } else {
                masked += "_ ";
            }
        }
        return masked.trim();
    }

    isWordGuessed() {
        for (let char of this.currentWord) {
            if (!this.guessedLetters.has(char)) return false;
        }
        return true;
    }

    submitGuess(letter) {
        if (!this.gameActive) {
            return { valid: false, alreadyGuessed: false, correct: false, gameEnded: true, reason: "game_over" };
        }
        if (!letter || !/^[A-Za-z]$/.test(letter)) {
            return { valid: false, alreadyGuessed: false, correct: false, gameEnded: false, reason: "invalid_char" };
        }
        const upperLetter = letter.toUpperCase();
        if (this.guessedLetters.has(upperLetter)) {
            return { valid: false, alreadyGuessed: true, correct: false, gameEnded: false };
        }
        
        this.guessedLetters.add(upperLetter);
        const isCorrect = this.currentWord.includes(upperLetter);
        if (!isCorrect) {
            this.wrongCount++;
        }
        
        const wordComplete = this.isWordGuessed();
        let gameEnded = false;
        let win = false;
        
        if (wordComplete) {
            this.gameActive = false;
            this.winFlag = true;
            gameEnded = true;
            win = true;
        } else if (this.wrongCount >= this.maxWrong) {
            this.gameActive = false;
            this.winFlag = false;
            gameEnded = true;
            win = false;
        }
        
        return {
            valid: true,
            alreadyGuessed: false,
            correct: isCorrect,
            gameEnded: gameEnded,
            win: win,
            wrongCount: this.wrongCount,
            wordComplete: wordComplete
        };
    }

    getRemainingAttempts() {
        return this.maxWrong - this.wrongCount;
    }

    getGuessedLetterSet() {
        return Array.from(this.guessedLetters);
    }

    getCurrentWordRaw() {
        return this.currentWord;
    }
}

// HangmanApp Controller
const HangmanApp = {
    gameInstance: null,
    wordBank: [],
    hintDatabase: {},
    uiElements: {},

    async loadWordsAndHints() {
        try {
            const response = await fetch('data/words.json');
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            if (data.words && Array.isArray(data.words) && data.hints) {
                this.wordBank = data.words.map(w => w.toUpperCase());
                this.hintDatabase = {};
                for (let [key, val] of Object.entries(data.hints)) {
                    this.hintDatabase[key.toUpperCase()] = val;
                }
                for (let w of this.wordBank) {
                    if (!this.hintDatabase[w]) {
                        this.hintDatabase[w] = "Keep guessing!";
                    }
                }
            } else {
                throw new Error("Invalid JSON structure");
            }
            return true;
        } catch (err) {
            console.error("Failed loading words.json, using fallback data", err);
            this.wordBank = ["JAVASCRIPT", "PYTHON", "HTML", "CSS", "REACT", "ANGULAR", "VUE", "NODEJS", "MONGODB", "EXPRESS", "DJANGO", "RUBY", "PHP", "TYPESCRIPT", "SWIFT", "KOTLIN", "JAVA", "CPLUSPLUS", "GITHUB", "DEVELOPER"];
            this.hintDatabase = {
                "JAVASCRIPT": "Most popular web programming language",
                "PYTHON": "A snake-named programming language",
                "HTML": "Structure of web pages",
                "CSS": "Makes websites beautiful",
                "REACT": "Frontend library by Facebook",
                "ANGULAR": "Google's frontend framework",
                "VUE": "Progressive JavaScript framework",
                "NODEJS": "JavaScript runtime for servers",
                "MONGODB": "NoSQL database",
                "EXPRESS": "Web framework for Node.js",
                "DJANGO": "Python web framework",
                "RUBY": "Programming language with Rails",
                "PHP": "Server-side scripting language",
                "TYPESCRIPT": "JavaScript with types",
                "SWIFT": "Apple's programming language",
                "KOTLIN": "Modern Android development language",
                "JAVA": "Write once run anywhere",
                "CPLUSPLUS": "High-performance system language",
                "GITHUB": "Platform for code hosting",
                "DEVELOPER": "Someone who builds software"
            };
            return false;
        }
    },

    updateHangmanGraphic(wrongCount) {
        const imgElement = this.uiElements.hangmanImg;
        if (!imgElement) return;
        let imgIndex = Math.min(wrongCount, 5);
        if (imgIndex < 0) imgIndex = 0;
        
        const imgSrc = HANGMAN_IMAGES[imgIndex];
        
        imgElement.classList.remove('img-fade');
        void imgElement.offsetWidth;
        imgElement.classList.add('img-fade');
        imgElement.src = imgSrc;
    },

    refreshUI() {
        if (!this.gameInstance) return;
        const masked = this.gameInstance.getMaskedWord();
        this.uiElements.wordDisplay.innerText = masked || "?";
        this.uiElements.hintText.innerText = this.gameInstance.currentHint;

        const guessedLettersArray = this.gameInstance.getGuessedLetterSet();
        const container = this.uiElements.letterChips;
        container.innerHTML = "";
        const currentWordSet = new Set(this.gameInstance.currentWord.split(''));
        
        for (let letter of guessedLettersArray.sort()) {
            const isCorrect = currentWordSet.has(letter);
            const chipSpan = document.createElement('span');
            chipSpan.className = `chip ${isCorrect ? 'used-correct' : 'used-wrong'}`;
            chipSpan.innerText = letter;
            container.appendChild(chipSpan);
        }
        
        if (guessedLettersArray.length === 0) {
            const emptyMsg = document.createElement('span');
            emptyMsg.innerText = "none yet";
            emptyMsg.style.opacity = "0.6";
            emptyMsg.style.fontSize = "0.8rem";
            container.appendChild(emptyMsg);
        }

        this.updateHangmanGraphic(this.gameInstance.wrongCount);

        const statusDiv = this.uiElements.statusMsg;
        const guessBtn = this.uiElements.guessBtn;
        const letterInput = this.uiElements.letterInput;

        if (!this.gameInstance.gameActive) {
            const isWin = this.gameInstance.winFlag;
            if (isWin) {
                statusDiv.innerHTML = "🏆 VICTORY! You saved the man! 🎉";
                statusDiv.style.background = "#2e6b3e";
            } else {
                statusDiv.innerHTML = `💀 GAME OVER! The word was "${this.gameInstance.getCurrentWordRaw()}". 💀`;
                statusDiv.style.background = "#8b3c2c";
            }
            guessBtn.disabled = true;
            letterInput.disabled = true;
        } else {
            statusDiv.innerHTML = `✨ ${this.gameInstance.getRemainingAttempts()} wrong attempts left ✨`;
            statusDiv.style.background = "#1f2d24";
            guessBtn.disabled = false;
            letterInput.disabled = false;
            letterInput.focus();
        }
    },

    handleGuess() {
        if (!this.gameInstance || !this.gameInstance.gameActive) {
            this.refreshUI();
            return;
        }
        const inputField = this.uiElements.letterInput;
        let rawLetter = inputField.value.trim();
        if (rawLetter === "") return;
        
        const guessResult = this.gameInstance.submitGuess(rawLetter);
        inputField.value = "";
        
        if (!guessResult.valid) {
            if (guessResult.alreadyGuessed) {
                this.showTemporaryMessage("⚠️ Letter already guessed!", 800);
            } else if (guessResult.reason === "invalid_char") {
                this.showTemporaryMessage("🔤 Enter a single letter (A-Z).", 800);
            }
            this.refreshUI();
            return;
        }

        if (!guessResult.correct) {
            this.showTemporaryMessage(`❌ "${rawLetter.toUpperCase()}" is wrong!`, 600);
        } else {
            this.showTemporaryMessage(`✅ Good guess! "${rawLetter.toUpperCase()}" is in the word!`, 600);
        }

        this.refreshUI();

        if (guessResult.gameEnded) {
            if (guessResult.win) {
                this.showTemporaryMessage("🎉 YOU WIN! Press PLAY AGAIN.", 1500);
            } else {
                this.showTemporaryMessage("😭 You lost... Press PLAY AGAIN.", 1500);
            }
            this.uiElements.guessBtn.disabled = true;
            this.uiElements.letterInput.disabled = true;
        } else {
            this.uiElements.letterInput.focus();
        }
    },

    showTemporaryMessage(msg, duration) {
        const statusDiv = this.uiElements.statusMsg;
        statusDiv.innerHTML = `⚡ ${msg} ⚡`;
        setTimeout(() => {
            if (this.gameInstance && this.gameInstance.gameActive) {
                statusDiv.innerHTML = `✨ ${this.gameInstance.getRemainingAttempts()} wrong attempts left ✨`;
                statusDiv.style.background = "#1f2d24";
            } else if (this.gameInstance && !this.gameInstance.gameActive) {
                this.refreshUI();
            }
        }, duration);
    },

    async restartGame() {
        if (!this.wordBank.length) {
            await this.loadWordsAndHints();
        }
        this.gameInstance = new HangmanGame(this.wordBank, this.hintDatabase, 6);
        this.gameInstance.initNewGame();
        this.uiElements.letterInput.value = "";
        this.uiElements.letterInput.disabled = false;
        this.uiElements.guessBtn.disabled = false;
        this.refreshUI();
        this.uiElements.letterInput.focus();
    },

    bindEvents() {
        this.uiElements.guessBtn.addEventListener('click', () => this.handleGuess());
        this.uiElements.playAgainBtn.addEventListener('click', () => this.restartGame());
        this.uiElements.letterInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.handleGuess();
            }
        });
    },

    async init() {
        this.uiElements = {
            hangmanImg: document.getElementById('hangmanImage'),
            wordDisplay: document.getElementById('wordDisplay'),
            hintText: document.getElementById('hintText'),
            letterChips: document.getElementById('letterChipsContainer'),
            guessBtn: document.getElementById('guessButton'),
            playAgainBtn: document.getElementById('playAgainButton'),
            letterInput: document.getElementById('letterInput'),
            statusMsg: document.getElementById('gameStatusMessage')
        };
        
        await this.loadWordsAndHints();
        this.gameInstance = new HangmanGame(this.wordBank, this.hintDatabase, 6);
        this.gameInstance.initNewGame();
        this.bindEvents();
        this.refreshUI();
        
        const container = document.querySelector('.game-container');
        if (container) {
            container.style.animation = "fadePop 0.6s ease-out";
        }
    }
};

window.addEventListener('DOMContentLoaded', () => {
    HangmanApp.init();
});