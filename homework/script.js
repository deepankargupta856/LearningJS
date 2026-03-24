let firstButton = document.createElement("button");
firstButton.style.backgroundColor = "red";
firstButton.innerHTML = "<b>Click Me!!</b>";
firstButton.style.color = "white";

document.querySelector("body").prepend(firstButton);

document.querySelector("p.para").classList.add("newClass");
