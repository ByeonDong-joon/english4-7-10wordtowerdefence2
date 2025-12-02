export class QuizSystem {
    constructor(game) {
        this.game = game;

        // English vocabulary data
        this.vocabulary = [
            { english: 'art', korean: '미술' },
            { english: 'birthday', korean: '생일' },
            { english: 'class', korean: '수업' },
            { english: 'computer', korean: '컴퓨터' },
            { english: 'cook', korean: '요리하다' },
            { english: 'wait', korean: '기다리다' },
            { english: 'day', korean: '날' },
            { english: 'hike', korean: '등산하다' },
            { english: 'lunch', korean: '점심 식사' },
            { english: 'party', korean: '파티' },
            { english: 'today', korean: '오늘' },
            { english: 'robot', korean: '로봇' },
            { english: 'Monday', korean: '월요일' },
            { english: 'Tuesday', korean: '화요일' },
            { english: 'Wednesday', korean: '수요일' },
            { english: 'Thursday', korean: '목요일' },
            { english: 'Friday', korean: '금요일' },
            { english: 'Saturday', korean: '토요일' },
            { english: 'Sunday', korean: '일요일' },
            { english: 'What day is it today?', korean: '오늘은 무슨 요일이니?' },
            { english: "It's Wednesday.", korean: '수요일이야.' },
            { english: 'I have a computer class.', korean: '나는 컴퓨터 수업이 있어.' },
            { english: 'comic book', korean: '만화책' },
            { english: 'hundred', korean: '100, 백' },
            { english: 'idea', korean: '생각' },
            { english: 'pencil case', korean: '필통' },
            { english: 'skirt', korean: '치마' },
            { english: 'take', korean: '가져가다' },
            { english: 'thousand', korean: '1,000, 천' },
            { english: 'toy car', korean: '장난감 자동차' },
            { english: 'will', korean: '~할 것이다' },
            { english: 'How much is it?', korean: '얼마예요?' },
            { english: "It's seven hundred won.", korean: '칠백 원이에요.' },
            { english: "I'll take it.", korean: '살게요.' },
            { english: 'bottle', korean: '병' },
            { english: 'brown', korean: '갈색' },
            { english: 'clean', korean: '청소하다' },
            { english: 'find', korean: '찾다' },
            { english: 'gray', korean: '회색' },
            { english: 'notebook', korean: '공책' },
            { english: 'park', korean: '공원' },
            { english: 'shoe', korean: '신발' },
            { english: 'so', korean: '정말' },
            { english: 'umbrella', korean: '우산' },
            { english: 'watch', korean: '손목시계' },
            { english: 'Is this your bag?', korean: '이것이 네 가방이니?' },
            { english: 'Yes, it is.', korean: '응, 맞아.' },
            { english: "No, it isn't.", korean: '아니, 그렇지 않아.' },
            { english: 'My cap is gray.', korean: '내 모자는 회색이야.' },
            { english: 'breakfast', korean: '아침 식사' },
            { english: 'dinner', korean: '저녁 식사' },
            { english: 'eleven', korean: '11, 열하나' },
            { english: 'fun', korean: '재미있는' },
            { english: 'movie', korean: '영화' },
            { english: 'twenty', korean: '20, 스물' },
            { english: 'music', korean: '음악' },
            { english: 'school', korean: '학교' },
            { english: 'thirty', korean: '30, 서른' },
            { english: 'time', korean: '시간' },
            { english: 'twelve', korean: '12, 열둘' },
            { english: 'forty', korean: '40, 마흔' },
            { english: 'What time is it?', korean: '몇 시니?' },
            { english: "It's ten thirty.", korean: '10시 30분이야.' },
            { english: "It's time for bed.", korean: '잘 시간이야.' },
            { english: 'soccer ball', korean: '축구공' },
            { english: 'fan', korean: '부채' },
            { english: 'doll', korean: '인형' },
            { english: 'eraser', korean: '지우개' },
            { english: 'this is for you', korean: '이건 네거야.' },
            { english: 'bag', korean: '가방' },
            { english: 'cap', korean: '모자' },
            { english: 'black', korean: '검정' },
            { english: 'blue', korean: '파랑' },
            { english: 'red', korean: '빨강' },
            { english: 'yellow', korean: '노랑' },
            { english: 'fifty', korean: '50, 오십' }
        ];
    }

    startQuiz() {
        // Get DOM elements when quiz starts (DOM is ready now)
        this.questionEl = document.getElementById('quiz-question');
        this.optionsEl = document.getElementById('quiz-options');
        this.generateQuestion();
    }

    generateQuestion() {
        const randomIndex = Math.floor(Math.random() * this.vocabulary.length);
        const word = this.vocabulary[randomIndex];

        // Determine question type
        // For words with 4 or fewer characters (excluding spaces), 10% chance of short answer
        const wordLength = word.english.replace(/\s/g, '').length;
        const isShortWord = wordLength <= 4;
        const shouldBeShortAnswer = isShortWord && Math.random() < 0.1;

        if (shouldBeShortAnswer) {
            // Short answer: Korean → English input
            this.generateShortAnswer(word);
        } else {
            // Multiple choice: 50% English → Korean, 50% Korean → English
            const isEnglishToKorean = Math.random() < 0.5;
            this.generateMultipleChoice(word, isEnglishToKorean);
        }
    }

    generateShortAnswer(word) {
        // Question: Korean meaning, answer: English word
        this.questionEl.innerHTML = `<strong>${word.korean}</strong>의 영어 단어를 입력하세요:`;

        this.optionsEl.innerHTML = `
            <input type="text" id="quiz-input" placeholder="영어로 입력하세요" autocomplete="off">
        `;

        // Wait for DOM update
        setTimeout(() => {
            const input = document.getElementById('quiz-input');
            if (input) {
                input.focus();
                input.onkeypress = (e) => {
                    if (e.key === 'Enter') {
                        const userAnswer = input.value.trim().toLowerCase();
                        const correctAnswer = word.english.toLowerCase();
                        this.checkAnswer(userAnswer === correctAnswer);
                    }
                };
            }
        }, 50);
    }

    generateMultipleChoice(word, isEnglishToKorean) {
        if (isEnglishToKorean) {
            // Show English, choose Korean meaning
            this.questionEl.innerHTML = `<strong>${word.english}</strong>의 뜻은?`;

            const options = this.generateKoreanOptions(word.korean);
            this.renderMultipleChoiceOptions(options, word.korean);
        } else {
            // Show Korean meaning, choose English word
            this.questionEl.innerHTML = `<strong>${word.korean}</strong>의 영어는?`;

            const options = this.generateEnglishOptions(word.english);
            this.renderMultipleChoiceOptions(options, word.english);
        }
    }

    generateKoreanOptions(correctAnswer) {
        const options = [correctAnswer];
        const availableWords = this.vocabulary.filter(w => w.korean !== correctAnswer);

        while (options.length < 4 && availableWords.length > 0) {
            const randomIndex = Math.floor(Math.random() * availableWords.length);
            const wrongAnswer = availableWords[randomIndex].korean;

            if (!options.includes(wrongAnswer)) {
                options.push(wrongAnswer);
            }
            availableWords.splice(randomIndex, 1);
        }

        return this.shuffleArray(options);
    }

    generateEnglishOptions(correctAnswer) {
        const options = [correctAnswer];
        const availableWords = this.vocabulary.filter(w => w.english !== correctAnswer);

        while (options.length < 4 && availableWords.length > 0) {
            const randomIndex = Math.floor(Math.random() * availableWords.length);
            const wrongAnswer = availableWords[randomIndex].english;

            if (!options.includes(wrongAnswer)) {
                options.push(wrongAnswer);
            }
            availableWords.splice(randomIndex, 1);
        }

        return this.shuffleArray(options);
    }

    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    renderMultipleChoiceOptions(options, correctAnswer) {
        this.optionsEl.innerHTML = '';
        options.forEach((opt) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.innerText = opt;

            const isCorrect = opt === correctAnswer;
            btn.onclick = () => this.checkAnswer(isCorrect);
            this.optionsEl.appendChild(btn);
        });
    }

    checkAnswer(isCorrect) {
        if (isCorrect) {
            this.game.money += 10;
            this.game.updateHUD();
        } else {
            this.game.lives -= 1;
            this.game.updateHUD();
            if (this.game.lives <= 0) {
                this.game.gameOver();
            }
        }
        this.generateQuestion();
    }
}
