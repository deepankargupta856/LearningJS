// window object is browser's object automatically 
// created by the browser and is a global object 
// so doesnot require us using it to reference 
// various useful methods like console, alert etc.

// Document Object Model- DOM 
// way to access html inside js
// as we can access the html and css via dom
// we use dom to manipulate the page 
// and make changes dynamically based on user
// 

console.log("get by id");
console.dir(document.getElementById("description"));

console.log("get by class name");
console.dir(document.getElementsByClassName("oyeoye")); 
// returns html collection which is like an array

console.log("get by tag");
console.dir(document.getElementsByTagName("p"));

// when we want to select based CSS Selectors
// class names are prefixed with . 
// id names are prefixed with #

let firstEl = document.querySelector("p");
console.dir(firstEl);

let allEl = document.querySelectorAll("p#description");
console.dir(allEl);


let div = document.querySelector("div");
console.dir(div);

let heading = document.querySelector("h1");
console.dir(heading);

let targetHeading = document.querySelector("h2#target");
console.dir(targetHeading);

let divs = document.querySelectorAll("div.box")
console.log(divs);
let innerTexts = ["IIM A", "IIM B", "IIM C"];
let idx = 0;
for(let div of divs){
    div.innerText = innerTexts[idx++];
}

let targetDiv = document.querySelector(".test");
// targetDiv.setAttribute("class","boom0");
console.log(targetDiv.getAttribute("class"));
console.log(targetDiv.getAttribute("name"));

targetDiv.style.backgroundColor = "orange";

let newButton = document.createElement("button");
newButton.innerText = "click Me!";
console.log(newButton);

targetDiv.after(newButton);

let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i>This is the latest offer 99%off</i>";

document.querySelector("body").prepend(newHeading);

let toBeRemoved = document.querySelector("div.test");
toBeRemoved.remove();
