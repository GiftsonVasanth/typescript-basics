let grade : number = 88.6;
let firstName : string = "John";
let lastName : string = "Doe";
let isGraduated : boolean = true;

//We can use backticks to create a template string
console.log(`Student: ${firstName} ${lastName}, Grade: ${grade}, Graduated: ${isGraduated}`);

// We cannot modify types

// grade = "A" // Error: Type 'string' is not assignable to type 'number'

// You can also use the 'any' type, but it's not recommended. We lose type safety.

let randomValue: any = 10;
randomValue = "Hello"; // No error
randomValue = true; // No error