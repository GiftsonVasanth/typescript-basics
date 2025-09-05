import { Shapes } from './Shapes';

export class Circle extends Shapes {
    constructor(private theX: number, private theY: number, private _radius: number) {
        super(theX, theY);
    }

    getInfo() : string {
        return super.getInfo() + `, radius=${this._radius}`;
    }

    calculateArea() : number {
        return Math.PI * this._radius * this._radius;
    }
}