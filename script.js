const letterContainer = document.getElementById("letter-space");
const optionsContainer = document.getElementById("option-space");
const userInputSection = document.getElementById("user-section");
const newGameContainer = document.getElementById("restart-space");
const newGameButton = document.getElementById("play-again-button");
const canvas = document.getElementById("canvas");
const resultText = document.getElementById("result-text");
console.log("newGameContainer:", newGameContainer);

let options = {
    coding: ["javascript", "python", "compile", "runtime", "github", "debugger", "library", "network", "syntax", "boolean", "function", "packet", "console", "virtual", "execute", "backend"],
    books: ["preface", "chapter", "author", "genre", "novel", "author", "edition", "binding", "glossary", "fable", "journal", "parable", "sequel", "volume", "fiction"],
    movies: ["chorus", "overture", "libretto", "costume", "melody", "rehearsal", "director", "actone", "ballet", "finale", "interlude", "orchestra", "spotlight", "tempo", "understudy"],
};

let winCount = 0;
let count = 0;
let chosenWord = "";

const displayOptions = () => {
    optionsContainer.innerHTML = `<h3>pick a category</h3>`;
    let buttonCon = document.createElement("div");
    for (let value in options) {
        let btn = document.createElement("button");
        btn.classList.add("options");
        btn.innerText = value;
        btn.onclick = () => generateWord(value);
        buttonCon.appendChild(btn);
    }
    optionsContainer.appendChild(buttonCon);
};

const blocker = () => {
    let optionsButtons = document.querySelectorAll(".options");
    let letterButtons = document.querySelectorAll(".letters");
    optionsButtons.forEach((button) => {
        button.disabled = true;
    });
    letterButtons.forEach((button) => {
        button.disabled = true;
    });
    newGameContainer.classList.remove("hide");
};

const generateWord = (optionValue) => {
    winCount = 0;
    count = 0;

    // Highlight category selected and disable others
    let optionsButtons = document.querySelectorAll(".options");
    optionsButtons.forEach((button) => {
        if (button.innerText.toLowerCase() === optionValue) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
            button.disabled = true;
        }
    });

    letterContainer.classList.remove("hide");
    let letterButtons = document.querySelectorAll(".letters");
    letterButtons.forEach((btn) => (btn.disabled = false));

    let optionArray = options[optionValue];
    chosenWord = optionArray[Math.floor(Math.random() * optionArray.length)].toUpperCase();

    let displayItem = chosenWord.replace(/./g, '<span class="dashes">_</span>');
    userInputSection.innerHTML = displayItem;

    resultText.innerHTML = "";
    newGameContainer.classList.add("hide");
};

const initializer = () => {
    console.log("initializer called");
    winCount = 0;
    count = 0;
    chosenWord = "";

    userInputSection.innerHTML = "";
    optionsContainer.innerHTML = "";
    letterContainer.classList.add("hide");
    newGameContainer.classList.add("hide");
    letterContainer.innerHTML = "";

    for (let i = 65; i < 91; i++) {
        let button = document.createElement("button");
        button.classList.add("letters");
        button.innerText = String.fromCharCode(i);
        button.disabled = true;
        button.addEventListener("click", () => {
            let charArray = chosenWord.split("");
            let dashes = document.getElementsByClassName("dashes");
            if (charArray.includes(button.innerText)) {
                charArray.forEach((char, index) => {
                    if (char === button.innerText) {
                        dashes[index].innerText = char;
                        winCount += 1;
                        if (winCount == charArray.length) {
                            resultText.innerHTML = `<h2 class='win-msg'>you win!</h2><p>the word was <span>${chosenWord}</span></p>`;
                            blocker();
                        }
                    }
                });
            } else {
                count += 1;
                drawMan(count);
                if (count == 6) {
                    resultText.innerHTML = `<h2 class='lose-msg'>you lose :(</h2><p>the word was <span>${chosenWord}</span></p>`;
                    blocker();
                }
            }
            button.disabled = true;
        });
        letterContainer.append(button);
    }
    displayOptions();
    let { initialDrawing } = canvasCreator();
    initialDrawing();
};

const canvasCreator = () => {
    let context = canvas.getContext("2d");
    context.beginPath();
    context.strokeStyle = "#000000";
    context.lineWidth = 2;
    const drawLine = (fromX, fromY, toX, toY) => {
        context.moveTo(fromX, fromY);
        context.lineTo(toX, toY);
        context.stroke();
    };
    const head = () => {
        context.beginPath();
        context.arc(70, 30, 10, 0, Math.PI * 2, true);
        context.stroke();
    };
    const body = () => {
        drawLine(70, 40, 70, 80);
    };
    const leftArm = () => {
        drawLine(70, 50, 50, 70);
    };
    const rightArm = () => {
        drawLine(70, 50, 90, 70);
    };
    const leftLeg = () => {
        drawLine(70, 80, 50, 110);
    };
    const rightLeg = () => {
        drawLine(70, 80, 90, 110);
    };
    const initialDrawing = () => {
        context.clearRect(0, 0, context.canvas.width, context.canvas.height);
        drawLine(10, 130, 130, 130);
        drawLine(10, 10, 10, 131);
        drawLine(10, 10, 70, 10);
        drawLine(70, 10, 70, 20);
    };
    return { initialDrawing, head, body, leftArm, rightArm, leftLeg, rightLeg };
};

const drawMan = (count) => {
    let { head, body, leftArm, rightArm, leftLeg, rightLeg } = canvasCreator();
    switch (count) {
        case 1:
            head();
            break;
        case 2:
            body();
            break;
        case 3:
            leftArm();
            break;
        case 4:
            rightArm();
            break;
        case 5:
            leftLeg();
            break;
        case 6:
            rightLeg();
            break;
        default:
            break;
    }
};

newGameButton.addEventListener("click", () => {
    initializer();
});

window.onload = initializer;