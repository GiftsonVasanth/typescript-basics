export abstract class Shapes {
    constructor(private _x : number, private _y : number) {

    }

    getInfo() : string {
        return `Shape: x=${this._x}, y=${this._y}`;
    }

    abstract calculateArea() : number;
}