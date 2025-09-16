const nextDay = document.getElementById("nextDay");
const food = document.getElementById("food");
const water = document.getElementById("water");
const rest = document.getElementById("rest");

let dayNumberText = document.getElementById("dayNumber");
let dayNumber = 1;

let healthStatusText = document.getElementById("healthStatus");
let healthStatus = 10;

let survivalChanceText = document.getElementById("survivalChance");
let survivalChance = 100;

let hungerText = document.getElementById("hunger");
let hunger = 10;

let thirstText = document.getElementById("thirst");
let thirst = 10;

let messageArea = document.getElementById("messageArea");

setInterval(() => {
    dayFunction();
    
    healthFunction();
    hungerTextFunction();
    thirstTextFunction();

    calculateSurvivalChance();
}, 2000);

nextDay.addEventListener('click', ()=> {
    dayFunction();
    
    healthFunction();
    hungerTextFunction();
    thirstTextFunction();

    calculateSurvivalChance();
});

food.addEventListener('click', ()=> {
    hungerFunction();
})

water.addEventListener('click', ()=> {
    thirstFunction();
})

rest.addEventListener('click', ()=> {
    restFunction();
})

function dayFunction() {
    dayNumber++;
    dayNumberText.textContent = "Current Day number: " + dayNumber;
}

function healthFunction() {
    healthStatus--;

    if (healthStatus <= 0) {
        gameOver();
    } else if (healthStatus <= 2) {
        messageArea.textContent = "You are in danger";
    } else if (healthStatus <= 5) {
        messageArea.textContent = "You are becoming weak";
    } 

    healthStatusText.textContent = "Health Status: " + healthStatus;
}

function hungerTextFunction() {
    hunger--;

    if (hunger <= 0) {
        gameOver();
    }

    hungerText.textContent = "Hunger: " + hunger;
}

function thirstTextFunction() {
    thirst--;

    if (thirst <= 0) {
        gameOver();
    }

    thirstText.textContent = "Thirst: " + thirst;
}

function hungerFunction() {
    let i = Math.floor(Math.random() * 10) + 1;

    hunger = Math.min(hunger + i, 10);

    hungerText.textContent = "Hunger: " + hunger;
    messageArea.textContent = "You found some scraps on the beach";
}

function thirstFunction() {
    let i = Math.floor(Math.random() * 10) + 1;

    thirst = Math.min(thirst + i, 10);

    thirstText.textContent = "Thirst: " + thirst;
    messageArea.textContent = "You found a small puddle to drink fresh water";
}

function restFunction() {
    setInterval(() => {
        healthStatus += 2;
    }, 2000);
    
    healthFunction();
}

function calculateSurvivalChance() {
    survivalChance = Math.round(Math.max(0, Math.min(100, (healthStatus / 100) * (80 - dayNumber * 2))));
    survivalChanceText.textContent = "Survival Chance: " + survivalChance + "%";
}

function processRandomEvent() {
    //something
}

function gameOver(){
    messageArea.textContent = "Game Over";
}