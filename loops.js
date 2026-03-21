// for(let i = 0; i < 5; i++){
//     console.log("Je Je", i);
// }
// console.log("loopover")
 
// let sum = 0;
// for(let i = 1; i <= n; i++){
//     sum+=i;
// }
// alert("Sum of numbers from 1 to "+ n+ " is "+ sum);

let str = "This is a string";
for(let s of str){
    console.log(s);
}

const student = {
    name: "Deepankar",
    email: "Deep@gh.cs",
    cgpa: 9.05
}

for(let key in student){
    console.log(key, student[key]);
} // for objects we use for in

for(let i = 0; i <=100; i++){
    if(i%2==0) console.log(i);
}

// assignment 1

let n = prompt("enter value of n - ");
let gameNumber = 5;
while(true){
    let guess = prompt("try to guess");
    if(guess == gameNumber){// prompt returns string
        alert("Yayy you won");
        break;
    }else if(guess > n){
        alert("Too high");
    }else alert("Too low");
}
