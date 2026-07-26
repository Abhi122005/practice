let submitBtn = document.getElementById('submitBtn');
let questionsForm = document.getElementById('questionsForm');
let cityHyderabad = document.getElementById('cityHyderabad');
let cityChennai = document.getElementById('cityChennai');
let cityDelhi = document.getElementById('cityDelhi');
let cityMumbai = document.getElementById('cityMumbai');
let resultMsg = document.getElementById('resultMsg');

function checkAnswer() {
    if (cityDelhi.checked) {
        resultMsg.style.color = 'green';
        resultMsg.textContent = "Correct answer!";
    } else if (
        cityHyderabad.checked ||
        cityChennai.checked ||
        cityMumbai.checked
    ) {
        resultMsg.style.color = 'red';
        resultMsg.textContent = "Wrong answer!";
    } else {
        resultMsg.style.color = 'red';
        resultMsg.textContent = "Please select the answer!";
    }
}

questionsForm.addEventListener("submit", function(event) {
    event.preventDefault();
    checkAnswer();
});