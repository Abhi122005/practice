const timerElement = document.getElementById("timer");
const quoteDisplay = document.getElementById("quoteDisplay");
const quoteInput = document.getElementById("quoteInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");
const spinner = document.getElementById("spinner");

let timer = 0;
let intervalId = null;

// Start Timer
function startTimer() {
    clearInterval(intervalId);
    timer = 0;
    timerElement.textContent = timer;

    intervalId = setInterval(function() {
        timer++;
        timerElement.textContent = timer;
    }, 1000);
}

// Get Random Quote
async function getQuote() {
    spinner.classList.remove("d-none"); // Show spinner
    quoteDisplay.textContent = "";
    result.textContent = "";
    quoteInput.value = "";

    const options = {
        method: "GET"
    };

    try {
        const response = await fetch("https://apis.ccbp.in/random-quote", options);
        const data = await response.json();

        quoteDisplay.textContent = data.content;
    } catch (error) {
        quoteDisplay.textContent = "Unable to load quote.";
    }

    spinner.classList.add("d-none"); // Hide spinner
    startTimer();
}

// Submit Button
submitBtn.addEventListener("click", function() {

    if (quoteInput.value.trim() === quoteDisplay.textContent.trim()) {

        clearInterval(intervalId);

        result.style.color = "green";
        result.textContent =
            "You typed in " + timer + " seconds";

    } else {

        result.style.color = "red";
        result.textContent =
            "You typed incorrect sentence";
    }

});

// Reset Button
resetBtn.addEventListener("click", function() {
    getQuote();
});

// Initial Load
getQuote();