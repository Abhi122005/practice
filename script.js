let subscribeForm = document.getElementById('subscribeForm');
let namel = document.getElementById('name');
let email = document.getElementById('email');
let nameErrMsg = document.getElementById('nameErrMsg');
let emailErrMsg = document.getElementById('emailErrMsg');

namel.addEventListener("blur", function() {
    if (namel.value.trim() === "") {
        nameErrMsg.textContent = "Required*";
    } else {
        nameErrMsg.textContent = "";

    }
});
email.addEventListener("blur", function() {
    if (email.value.trim() === "") {
        emailErrMsg.textContent = "Required*";

    } else {
        emailErrMsg.textContent = "";
    }
});

subscribeForm.addEventListener("submit", function() {
    event.preventDefault();
    if (namel.value.trim() === "") {
        nameErrMsg.textContent = "Required*";
    }
    if (email.value.trim() === "") {
        emailErrMsg.textContent = "Required*";
    }
});