let addUserForm = document.getElementById('addUserForm');
let nameErrMsg = document.getElementById('nameErrMsg');
let emailErrMsg = document.getElementById('emailErrMsg');
let namel = document.getElementById('name');
let email = document.getElementById('email');
let statusl = document.getElementById('status');
let male = document.getElementById('genderMale');
let female = document.getElementById('genderFemale');
addUserForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let invalid = true;
    if (namel.value === "") {
        nameErrMsg.style.color = "red";
        nameErrMsg.textContent = "Required*";
    } else {
        nameErrMsg.textContent = "";
    }
    if (email.value === "") {
        emailErrMsg.style.color = 'red';
        emailErrMsg.textContent = "Required*";
    } else {
        emailErrMsg.textContent = "";
    }
    if (!invalid) {
        return;
    }
    let gender = male.checked ? "Male" : "Female";
    let userData = {
        name: namel.value,
        email: email.value,
        gender: gender.toLowerCase(),
        status: statusl.value.toLowerCase()
    };
    fetch("https://gorest.co.in/public-api/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer YOUR_ACCESS_TOKEN"
            },
            body: JSON.stringify(userData)
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            console.log(data);
            if (data.code === 422) {
                data.data.forEach(function(item) {
                    if (item.field === "email") {
                        emailErrMsg.textContent = item.message;
                    }
                });
            }
        });
});