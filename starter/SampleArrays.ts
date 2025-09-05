// basic looping

for (let i = 0; i < 5; i++) {
    console.log(i);
}

//looping through number array
let numbers: number[] = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// looping through string array
let fruits: string[] = ["Apple", "Banana", "Cherry"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Enhanced for loop
for (let number of numbers) {
    console.log(number);
}

for (let fruit of fruits) {
    console.log(fruit);
}

//Growable arrays
fruits.push("Date");
fruits.push("Elderberry");

for (let fruit of fruits) {
    console.log(fruit);
}