let firstButton = document.createElement("button");
firstButton.style.backgroundColor = "red";
firstButton.innerHTML = "<b>Click Me!!</b>";
firstButton.style.color = "white";

document.querySelector("body").prepend(firstButton);

document.querySelector("p.para").classList.add("newClass");

let targetDiv = document.querySelector("div");
targetDiv.onmouseover= (event) => {
    console.log(event);
    console.log(event.type);
    console.log(event.target);
    console.log("hoverinnn");
};

let button =document.createElement("button");
button.innerHTML = "<b>yello</b>";
document.querySelector("body").append(button);
const handler = (event) => {
    console.log(event.target);
    console.log("bottom button was clicked");
};
button.addEventListener("click", handler);

button.removeEventListener("click", handler);

const toggleButton = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme");

if(currentTheme){
    document.documentElement.setAttribute('dark-theme', currentTheme);
}

toggleButton.addEventListener("click", ()=> {
    let theme = document.documentElement.getAttribute("data-theme");
    let newTheme = theme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme); 
});

