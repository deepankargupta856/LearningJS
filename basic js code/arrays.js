let marks = [12, 14, 15, 16, 18];
marks[2] = 18;
// in JS - strings <-> immutable, arrays <-> mutable
console.log(marks);
console.log(marks.length);
// iterables - strings, arrays, objects
// for(let idx = 0; idx < marks.length; idx++){
//     console.log(marks[idx]);
// }
let sum = 0;
for(let item of marks){
    sum+= item;
}

console.log("Average marks is", (sum/marks.length));

let prices = [250, 645, 300, 900, 50]
prices.push(295);
for(let idx = 0; idx < prices.length; idx++){
    prices[idx] = prices[idx] - prices[idx]/10;
}
prices.pop();
console.log(prices);

let marvel = ["stanlee", "bretlee"]
let dc = ["knight", "bright"]
let movies = marvel.concat(dc);

movies.unshift("bred");//push to start of array
movies.shift(); //pop from start of array

let companies = ["BloomBerg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
console.log(companies);
companies.shift();
console.log(companies);
companies.splice(1,1,"Ola");
console.log(companies);
companies.push("Amazon");
console.log(companies);