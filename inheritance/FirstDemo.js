"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Circle_1 = require("./Circle");
var Rectangle_1 = require("./Rectangle");
// let myShapes = new Shapes(5, 10); --> This will not work when we create an abstract class
var myCircle = new Circle_1.Circle(5, 10, 20);
var mtRectangle = new Rectangle_1.Rectangle(15, 20, 30, 25);
// console.log(myShapes.getInfo()); --> This will not work when we create an abstract class
console.log(myCircle.getInfo());
console.log(mtRectangle.getInfo());
var shapes = [];
//shapes.push(myShapes); --> This will not work when we create an abstract class
shapes.push(myCircle);
shapes.push(mtRectangle);
shapes.forEach(function (s) {
    console.log(s.getInfo());
    console.log("Area = ".concat(s.calculateArea()));
});
for (var _i = 0, shapes_1 = shapes; _i < shapes_1.length; _i++) {
    var shape = shapes_1[_i];
    console.log(shape.getInfo());
    console.log("Area = ".concat(shape.calculateArea()));
}
