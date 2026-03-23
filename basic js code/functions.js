function myFunction(message){
    // message is parameter
    console.log(message);
    console.log("badiyaaa");
}

myFunction("Ram ram");// we pass arguments here 
myFunction("Jai shree ram");

function sum(a, b){
    // function params are local variables which have block space
    return a + b;
}

console.log(sum(125,49));

let mul = (a,b) =>{
    return a*b;
}

console.log(mul);
console.log(mul(2,4));

const yeyy = () =>{
    console.log("yaya");
}

yeyy();

// Assignment 1
const getVowelsCount = (str) => {
    let count = 0;
    for(let s of str){
        s = s.toLowerCase();
        if(s=='a'||s=='e'||s=='i'||s=='o'||s=='u') 
            count++;
    }
    return count;
}
console.log(getVowelsCount("Dream College"));
// methods are functions which have been bind together with some data structure


// for Each function is used when we
//  want to perform some same set of 
// operations on every element of the array
let arr = ["Delhi", "Mumbai", "Chadigarh"]

arr.forEach((val, idx) =>{ // forEach is a higher order function
    // idx and arr are optional
    console.log(val.toUpperCase(),idx, arr);
});

// ASSIGNMENT 2

numArr = [1,2,3,4,5]

numArr.forEach((val) => {
    console.log(val*val);
    }
)

// important array based methods

// map -  it is used to map every 
// element of an array and it returns a new array

let newArr = numArr.map((val) => {
    return val+5;
});

console.log(newArr);

// filter - it used to filter elements out of an array
// based on some condition; creates a new array 

let evenArr = newArr.filter((val)=>{
    return val%2==0; 
    // whenever true element added to ans array
});

console.log(evenArr);

// reduce - performs some operations to yield a single
// value as result from an input array

let avg = newArr.reduce((res, curr)=>{
    return res + curr;
}) / newArr.length;

console.log(avg);

// ASSIGNMENT 3

let marks = [12,34,56,78,98,65,34,46];

let filteredStudents = marks.filter((val) => {
    return val > 50;
});

console.log(filteredStudents);

// ASSIGNMENT 4

let n = prompt("enter a number : ");

let array = new Array(n);

for(let i = 1; i <= n; i++){
    array[i-1] = i;
}

console.log(array);

let sumOfArr = array.reduce((res, curr)=>{
    return res + curr;
});

let prod = array.reduce((res, curr) =>{
    return res*curr;
});

console.log(`sum is ${sumOfArr}`);
console.log(`product is ${prod}`);