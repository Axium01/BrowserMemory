
const message = document.getElementById("message");

document.getElementById("save-button").addEventListener("click", saveItem);
document.getElementById("load-button").addEventListener("click", loadItem);
document.getElementById("clear-button").addEventListener("click", clearItem);

function saveItem() {
    let input = document.getElementById("text-input");
    localStorage.setItem("Memory", input.value);
}

function loadItem() {
    if (localStorage.getItem("Memory") != null) {
        let textInput = document.getElementById("text-input");
        let output = localStorage.getItem("Memory");

        textInput.value = output;
    } else {
        message.innerText = "No creature exists yet!";
    }
}

function clearItem() {
    localStorage.removeItem("Memory");
}

// on program load (after the page loads), this runs if a creature exists
if (localStorage.getItem("Memory") != null) {
    let textInput = document.getElementById("text-input");
    let output = localStorage.getItem("Memory");

    textInput.value = output;
}


// the below code is for testing JSON stringify and parse, uncomment to run it
/*
let jsonTest = {creatureName: "Test_Creature", creaturePower: 1};
console.log(jsonTest); // printing out object BEFORE stringify

// seems to make the property names into strings (so creatureName becomes "creatureName")
// ^ .parse undoes this
// this needs to be done since setItem requires a string and not an object (or any other kind)
localStorage.setItem("jsonTestKey", JSON.stringify(jsonTest));

jsonTestParse = JSON.parse(localStorage.getItem("jsonTestKey"));
console.log(jsonTestParse);
console.log(jsonTestParse.creatureName + " " + jsonTestParse.creaturePower);
*/