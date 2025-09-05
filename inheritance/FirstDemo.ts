import { Circle } from "./Circle";
import { Rectangle } from "./Rectangle";
import { Shapes } from "./Shapes";

// let myShapes = new Shapes(5, 10); --> This will not work when we create an abstract class
let myCircle = new Circle(5, 10, 20);
let mtRectangle = new Rectangle(15, 20, 30, 25);

// console.log(myShapes.getInfo()); --> This will not work when we create an abstract class
console.log(myCircle.getInfo());
console.log(mtRectangle.getInfo());

let shapes: Shapes[] = [];
//shapes.push(myShapes); --> This will not work when we create an abstract class
shapes.push(myCircle);
shapes.push(mtRectangle);

shapes.forEach(s => {
    console.log(s.getInfo());
    console.log(`Area = ${s.calculateArea()}`);
});


for (let shape of shapes) {
    console.log(shape.getInfo());
    console.log(`Area = ${shape.calculateArea()}`);
}