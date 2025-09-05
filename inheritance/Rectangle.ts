import { Shapes } from "./Shapes"

export class Rectangle extends Shapes {
    constructor(private theX: number, private theY: number, private _width: number, private _height: number) {
        super(theX, theY);
    }

    getInfo(): string {
        return super.getInfo() + `, width=${this._width}, height=${this._height}`;
    }

    calculateArea(): number {
        return this._width * this._height;
    }
}