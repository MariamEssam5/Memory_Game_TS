import { Card } from "./Models/Card.js";
class MemoryGame {
    boardElement; //
    progressBar;
    startOv;
    startButton;
    cards = [];
    flippedCards = [];
    locked = true;
    matchedCount = 0;
    //goz2 el audios bta3ty:
    fullTrack = new Audio("./assets/audio/fulltrack.mp3");
    flipSound = new Audio("./assets/audio/flip.mp3");
    goodSound = new Audio("./assets/audio/good.mp3");
    failSound = new Audio("./assets/audio/fail.mp3");
    winSound = new Audio("./assets/audio/game-over.mp3");
    //el images names 7tteho fe array of strings :
    imagesNames = [
        "1.png",
        "2.png",
        "3.png",
        "4.png",
        "5.png",
        "6.png",
        "7.png",
        "8.png",
        "9.png",
        "10.png",
    ];
    constructor() {
        this.fullTrack.loop = true; //34an a5ly el sound ele bta3 y4t8l tol el wa2t
        this.boardElement = document.getElementById("game-board");
        this.progressBar = document.getElementById("progress-bar");
        this.startOv = document.getElementById("start");
        this.startButton = document.getElementById("start-button");
        this.initializeGame();
        this.startButton.addEventListener("click", () => {
            this.startGame();
            console.log("Start button clicked");
        });
    }
    initializeGame() {
        //hkrr el swr double kol wa7da.
        let gamesImages = [...this.imagesNames, ...this.imagesNames]; //hna 3mlna array feha el 10 swr double.
        gamesImages.sort(() => Math.random() - 0.5); //hna 3mlna shuffle lel array 3shan el swr ytbadel makanha kol mara.
        gamesImages.forEach((imageName, index) => {
            let newCard = new Card(index, `./assets/images/${imageName}`);
            this.cards.push(newCard);
            newCard.element.addEventListener("click", () => {
                this.CardClick(newCard);
            });
            this.boardElement.appendChild(newCard.element);
        });
    }
    startGame() {
        this.startOv.style.display = "none";
        if (this.fullTrack.paused) {
            this.fullTrack.play();
        }
        this.cards.forEach((card) => {
            card.flip(); //b2lb el swr kolaha fe el awl 34an el user y4ofha wyftkr mkanha
        });
        setTimeout(() => {
            this.cards.forEach((card) => {
                card.flip();
            });
            this.locked = false;
        }, 5000);
    }
    CardClick(card) {
        // if (this.fullTrack.paused) {
        //   this.fullTrack.play();
        // }
        //bw2f lw el boared locked aw das 3ala nafs elcard  aw lw das 3la alrady matched card
        if (this.locked)
            return;
        if (card === this.flippedCards[0])
            return;
        if (card.isMatched)
            return;
        card.flip();
        this.flipSound.currentTime = 0; //brg3 el sound mn el awl kol mara 34an lw 3mlt flip tany bsor3a el sot y4t8l
        this.flipSound.play();
        this.flippedCards.push(card);
        if (this.flippedCards.length === 2) {
            this.checkMatch();
        }
    }
    checkMatch() {
        this.locked = true;
        const card1 = this.flippedCards[0];
        const card2 = this.flippedCards[1];
        if (!card1 || !card2)
            return;
        if (card1.imageSrc === card2.imageSrc) {
            //lw tl3o sa7 w 7asal matching
            this.goodSound.currentTime = 0; // brg3 el sound llbdaya 34an lw 3mlt 2 s7 wara b3d el sound yt3mlo play tany
            this.goodSound.play();
            card1.isMatched = true;
            card2.isMatched = true;
            this.matchedCount += 2; // We matched 2 cards
            const percentage = (this.matchedCount / this.cards.length) * 100;
            this.progressBar.style.width = `${percentage}%`; //bbd2 azwd el width bta3 el bar lma by7sl matching
            this.resetBoard();
            if (this.matchedCount === this.cards.length) {
                setTimeout(() => {
                    this.winSound.play();
                    alert("Congratulations! You won! 🎉");
                }, 500);
            }
        }
        else {
            //lw m7sl4 matching
            this.failSound.currentTime = 0;
            this.failSound.play();
            setTimeout(() => {
                card1.flip();
                card2.flip();
                this.resetBoard();
            }, 1000); //bstna sanya abl ma a3ml flip tany
        }
    }
    resetBoard() {
        this.flippedCards = [];
        this.locked = false;
    }
}
new MemoryGame();
//# sourceMappingURL=app.js.map