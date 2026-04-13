import type { ICard } from "../Interfaces/ICard.js";
export declare class Card implements ICard {
    id: number;
    imageSrc: string;
    isFlipped: boolean;
    isMatched: boolean;
    element: HTMLImageElement;
    constructor(id: number, imageSrc: string);
    setElement(): void;
    flip(): void;
}
//# sourceMappingURL=Card.d.ts.map