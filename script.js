function checkStrength() {
    let pass = document.getElementById("password").value;

    let hasUpper = 0;
    let hasLower = 0;
    let hasDigit = 0;
    let hasSpecial = 0;
    let score = 0;

    for (let i = 0; i < pass.length; i++) {
        let ch = pass[i];

        if (ch >= 'A' && ch <= 'Z')
            hasUpper = 1;
        else if (ch >= 'a' && ch <= 'z')
            hasLower = 1;
        else if (ch >= '0' && ch <= '9')
            hasDigit = 1;
        else
            hasSpecial = 1;
    }

    if (pass.length >= 8) score++;
    if (hasUpper) score++;
    if (hasLower) score++;
    if (hasDigit) score++;
    if (hasSpecial) score++;

    let result = document.getElementById("result");

    if (score <= 2) {
        result.textContent = "Weak Password";
        result.style.color = "red";
    } 
    else if (score <= 4) {
        result.textContent = "Medium Password";
        result.style.color = "orange";
    } 
    else {
        result.textContent = "Strong Password";
        result.style.color = "green";
    }
}
