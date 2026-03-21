// Strings - 
let str = "THis is a String";
console.log(str[10]);

const item = {
    name: "Pen",
    price: 10
}

console.log("The item is ", item.name, "costing", item.price);
//Template Literals - used to do string interpolations 
let splStr = `the item is ${item.name} which costs ${item.price}`;
console.log(splStr);
console.log(typeof splStr);
// length of escape character is one despite 2 chars


let fullName = prompt("enter your name");
let arr = fullName.split(" ");
let userName = "@" + arr[0].toLowerCase() + arr[1].toLowerCase() + fullName.length;
alert(`Your user name is ${userName}`);