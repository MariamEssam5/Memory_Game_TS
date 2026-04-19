export class Card {
    id;
    imageSrc;
    isFlipped = false;
    isMatched = false;
    element; //de property 34an a7ot feha ele el html element bta el card
    constructor(id, imageSrc) {
        this.id = id;
        this.imageSrc = imageSrc;
        this.element = document.createElement("img"); //b create element bel dom mn no3 img
        this.setElement();
    }
    setElement() {
        this.element.src = "./assets/back.png";
        this.element.setAttribute("data-id", this.id.toString());
    }
    flip() {
        this.isFlipped = !this.isFlipped;
        if (this.isFlipped) {
            this.element.src = this.imageSrc;
        }
        else {
            this.element.src = "./assets/back.png";
        }
    }
}
//# sourceMappingURL=Card.js.map