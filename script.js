// Get calculator container
let calculator = document.getElementById("calculator");

// Create display
let display = document.createElement("input");
display.setAttribute("type", "text");
display.setAttribute("id", "display");
display.disabled = true;

calculator.appendChild(display);


// Create button container
let buttonContainer = document.createElement("div");
buttonContainer.setAttribute("id","buttons");

calculator.appendChild(buttonContainer);


// Button values
let buttons = [
"7","8","9","/",
"4","5","6","*",
"1","2","3","-",
"0",".","%","+",
"C","="
];


// Create buttons using DOM
buttons.forEach(value => {

let btn = document.createElement("button");

btn.innerText = value;

btn.addEventListener("click",function(){
handleClick(value);
});

buttonContainer.appendChild(btn);

});


// Button click logic
function handleClick(value){

if(value === "C"){
display.value = "";
}

else if(value === "="){
try{
display.value = eval(display.value);
}
catch{
alert("Invalid Expression");
}
}

else{
display.value += value;
}

}


// Keyboard support
document.addEventListener("keydown",function(event){

let key = event.key;

// Allow numbers
if(!isNaN(key)){
display.value += key;
}

// Allow operators
else if(key === "+" || key === "-" || key === "*" || key === "/" || key === "%" || key === "."){
display.value += key;
}

// Enter = calculate
else if(key === "Enter"){
display.value = eval(display.value);
}

// Backspace delete
else if(key === "Backspace"){
display.value = display.value.slice(0,-1);
}

// Other keys
else{
alert("Only numbers are allowed");
}

});