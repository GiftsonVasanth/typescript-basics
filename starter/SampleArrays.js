// basic looping
for (var i = 0; i < 5; i++) {
    console.log(i);
}
//looping through number array
var numbers = [1, 2, 3, 4, 5];
for (var i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
// looping through string array
var fruits = ["Apple", "Banana", "Cherry"];
for (var i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
// Enhanced for loop
for (var _i = 0, numbers_1 = numbers; _i < numbers_1.length; _i++) {
    var number = numbers_1[_i];
    console.log(number);
}
for (var _a = 0, fruits_1 = fruits; _a < fruits_1.length; _a++) {
    var fruit = fruits_1[_a];
    console.log(fruit);
}
//Growable arrays
fruits.push("Date");
fruits.push("Elderberry");
for (var _b = 0, fruits_2 = fruits; _b < fruits_2.length; _b++) {
    var fruit = fruits_2[_b];
    console.log(fruit);
}
