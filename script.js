function checkpass(pass) {

    let hasUpper = false;
    let hasLower = false;
    let hasNumber = false;
    let hasLength = false;

    if (pass.length >= 8) {
        hasLength = true;
    }

    for (let i = 0; i < pass.length; i++) {

        if (pass[i] >= 'A' && pass[i] <= 'Z') {
            hasUpper = true;
        }

        else if (pass[i] >= 'a' && pass[i] <= 'z') {
            hasLower = true;
        }

        else if (pass[i] >= '0' && pass[i] <= '9') {
            hasNumber = true;
        }
    }

    return hasUpper && hasLower && hasNumber && hasLength;
}

function checkPassword() {

    let pass = document.getElementById("password").value;

    let result = document.getElementById("result");
    if (checkpass(pass)) {
        result.innerText = "Good Password";
        result.style.color = "#22c55e"
    }

    else {

        result.innerText = "Weak Password";
        result.style.color = "#ef4444"
    }
}

document.querySelector("#password").addEventListener('keydown', (evnt) => {
    if (evnt.code === "Enter") {
        checkPassword()
    }

})