export interface ICard {
    id: number;
    imageSrc: string;
    isFlipped: boolean;
    isMatched: boolean;
    flip(): void;
}
