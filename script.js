let updatePasswordForm=document.getElementById('updatePasswordForm');
let newPassword=document.getElementById('newPassword');
let confirmPassword=document.getElementById('confirmPassword');
let newPasswordErrMsg=document.getElementById('newPasswordErrMsg');
let confirmPasswordErrMsg=document.getElementById('confirmPasswordErrMsg');
let updateBtn=document.getElementById('updateBtn');
newPasswordErrMsg.style.color = "red";
confirmPasswordErrMsg.style.color = "red";
function validateNewPassword() {
    if (newPassword.value.trim() === "") {
        newPasswordErrMsg.textContent = "Required*";
    } else {
        newPasswordErrMsg.textContent = "";
    }
}

function validateConfirmPassword() {
    if (confirmPassword.value.trim() === "") {
        confirmPasswordErrMsg.textContent = "Required*";
    } else {
        confirmPasswordErrMsg.textContent = "";
    }
}

// Blur Events
newPassword.addEventListener("blur", validateNewPassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);

// Submit Event
updatePasswordForm.addEventListener("submit", function (event) {
    event.preventDefault();

    validateNewPassword();
    validateConfirmPassword();
});