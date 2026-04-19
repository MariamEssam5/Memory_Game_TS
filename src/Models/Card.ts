import type { ICard } from "../Interfaces/ICard.js";

export class Card implements ICard {
  id: number;
  imageSrc: string;
  isFlipped: boolean = false;
  isMatched: boolean = false;
  element: HTMLImageElement;//de property 34an a7ot feha ele el html element bta el card
  constructor(id: number, imageSrc: string) {
    this.id = id;
    this.imageSrc = imageSrc;
    this.element = document.createElement("img");//b create element bel dom mn no3 img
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
    } else {
      this.element.src = "./assets/back.png";
    }
  }
}
