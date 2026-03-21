// Arithmetic Operations
let a = 5;
let b = "5";

console.log("a + b -> ", a + b );
console.log("a - b -> ", a - b );
console.log("a * b -> ", a*b);
console.log("a / b -> ", a/b);
console.log("a % b -> ", a % b);
console.log("a ^ b -> ", a**b);
console.log("++a", ++a);
console.log("--a", --a);

// Comparison Operations
console.log("a == b", a==b); // checks only value
console.log("a === b", a === b); // checks value and type
console.log("a == b", a!=b);
console.log("a === b", a !== b); 

// Logical Operations
console.log("a==b && a === b", a==b && a === b);
console.log("a==b || a === b", a==b || a === b);
console.log("a==b && !a === b", a==b && !(a === b));

// Conditional Operations

let age = 12;

if(age >=18){
    console.log("You can vote");
}else{
    console.log("You cant vote");
}

let mode = "dark";
let color;

// if(mode == "dark") color = "black";
// else if(mode == "light") color = "White";

color = mode === "dark" ? "black": "white"; // ternary

console.log(color); // comma in console.log automatically adds a space

alert("Hellow!!"); // create one time pop up

//assignment 1
let num = prompt("Enter a number "); // popup to take user input 

if(num%5 === 0) alert("MUltiple of 5");
else alert("Not a multiple of 5");


// assignment 2
let marks = prompt("Enter your marks - ");

if(marks<0 || marks>100) alert("Invalid marks");
else if(marks>=0&&marks<=49) alert("Grade - F");
else if(marks>=50&&marks<=59) alert("Grade -> D");
else if(marks>=60&&marks<=69) alert("Grade -> D");
else if(marks>=70&&marks<=79) alert("Grade -> D");
else alert("Grade -> A");