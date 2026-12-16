/*  USER KEYBOARD CODE*/

//alphabet used to generate the games keyboard
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

//GET THE CONTAINER FOR THE KEYBOARD
const keyboard = document.getElementById("keyboard");

//players lives and array of letters guessed
let lives= 6;
let guessedLetters = [];


for(let i=0; i < alphabet.length; i++){

    //create the button
    let button = document.createElement("button");

    button.textContent = alphabet[i];

    button.classList.add("letter-button");

    //adds the button to the html container
    keyboard.appendChild(button);

    button.addEventListener("click", function(){

        // Disable the button after it has been clicked
        button.disabled = true;

        let guessedLetter = alphabet[i];
        guessedLetters.push(guessedLetter);

        // Check if the guessed letter is in the word
        if(randWord.includes(guessedLetter)){

            console.log("Correct guess!!");

            // Check every position in the word
            for(let j = 0; j < randWord.length; j++){

                if(randWord[j] === guessedLetter){
                hiddenWord[j] = guessedLetter;
                }
            }

        } else {

            // Remove one life
            console.log("Incorrect guess!");

            lives--;

            document.getElementById("lives").textContent =
            "❤️ ".repeat(lives) + "♡ ".repeat(6 - lives);
        }

        // Update the hidden word display
        document.getElementById("word-display").textContent = hiddenWord.join("");

        console.log("Disabled " + guessedLetter);

        // Check if the player has guessed the entire word
        if (!hiddenWord.includes("_ ")) {

            document.getElementById("score").textContent = "YOU WIN!";

        }
        // Check if the player has run out of lives
        else if (lives === 0) {

            document.getElementById("score").textContent = "YOU LOSE!";

            // Reveal the complete word
            document.getElementById("word-display").innerHTML = "";

            for (let j = 0; j < randWord.length; j++) {

                let letter = document.createElement("span");

                // Check whether the letter was guessed
                if (guessedLetters.includes(randWord[j])) {
                    letter.textContent = randWord[j];
                    letter.style.color = "#55DDE0";
                } else {
                    letter.textContent = randWord[j];
                    letter.style.color = "#F16B9A";
                }

                document.getElementById("word-display").appendChild(letter);
            }
        }

    });

}

/*WORD TO GUESS CODE*/

const wordBank = {
    programming: ["JAVASCRIPT","VARIABLE","FUNCTION", "DATABASE", "COUMPUTER"],
    GameDevelopment: ["UNREAL", "UNITY", "BLUEPRINT", "ANIMATION"],
    Gaming: ["DUNGEON", "DRAGON", "QUEST", "wIZARD", "INVENTORY"]
}

//GET THE AVAILABLE CATERGORIES
const categories = Object.keys(wordBank);

//select a random category
let randCategory = categories[Math.floor(Math.random() * categories.length)];

//select a random word in the category
let words = wordBank[randCategory];

let randWord = words[Math.floor(Math.random() * words.length)];

console.log("word:" + randWord);

//update the category
document.getElementById("category").textContent = randCategory;
document.getElementById("score").textContent = "";

/*LINES GENERATED FOR EACH LETTER IN THE WORD*/
let hiddenWord = [];

for(let i = 0; i < randWord.length; i++){
    hiddenWord.push("_ ");
}

//display the dashes for the hiddent word
document.getElementById("word-display").textContent = hiddenWord.join("");

//NEW GAME CODE, RESET GAME 
/* NEW GAME FUNCTION */

function newGame(){

    // Select a new random category
    randCategory = categories[Math.floor(Math.random() * categories.length)];

    // Select a random word from that category
    words = wordBank[randCategory];

    randWord = words[Math.floor(Math.random() * words.length)];

    // Reset the hidden word
    hiddenWord = [];

    for(let i = 0; i < randWord.length; i++){
        hiddenWord.push("_ ");
    }

    // Reset lives
    lives = 6;

    // Reset guessed letters
    guessedLetters = [];

    // Update the category
    document.getElementById("category").textContent = randCategory;

    // Clear the result message
    document.getElementById("score").textContent = "";

    // Reset the hearts
    document.getElementById("lives").textContent = "❤️ ".repeat(6);

    // Display the new hidden word
    document.getElementById("word-display").textContent = hiddenWord.join("");

    // Re-enable all keyboard buttons
    let buttons = keyboard.querySelectorAll("button");

    buttons.forEach(function(button){
        button.disabled = false;
    });

    console.log("New word: " + randWord);
}

// Connect the New Game button
document.getElementById("button-newGame").addEventListener("click", newGame);