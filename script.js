function togglePassword() {

    let password = document.getElementById("password");
    let toggle = document.getElementById("toggle");

    if (password.type === "password") {

        password.type = "text";
        toggle.innerHTML = "Hide";

    } else {

        password.type = "password";
        toggle.innerHTML = "Show";

    }
}


function checkPassword() {

    let password = document.getElementById("password").value;

    let upper = false;
    let lower = false;
    let number = false;
    let special = false;

    let result = document.getElementById("result");
    let suggestions = document.getElementById("suggestions");

    result.innerHTML = "";
    suggestions.innerHTML = "";

    if (password.length === 0) {

        result.innerHTML = "Please enter a password";
        result.className = "invalid";
        return;

    }

    // Check password characters

    for (let ch of password) {

        if (ch >= 'A' && ch <= 'Z') {

            upper = true;

        }

        else if (ch >= 'a' && ch <= 'z') {

            lower = true;

        }

        else if (ch >= '0' && ch <= '9') {

            number = true;

        }

        else if ("!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~".includes(ch)) {

            special = true;

        }

    }


    // Check repeated characters

    let unique = new Set(password).size === password.length;


    // Check common passwords

    let commonPasswords = [
        "password",
        "password123",
        "12345678",
        "qwerty123",
        "admin123"
    ];

    let common = commonPasswords.includes(password.toLowerCase());


    // Generate suggestions

    let tips = [];

    if (password.length < 8) {
        tips.push("Use at least 8 characters");
    }

    if (!upper) {
        tips.push("Add an uppercase letter (A-Z)");
    }

    if (!lower) {
        tips.push("Add a lowercase letter (a-z)");
    }

    if (!number) {
        tips.push("Add a number (0-9)");
    }

    if (!special) {
        tips.push("Add a special character (!@#$%)");
    }

    if (!unique) {
        tips.push("Avoid repeating characters");
    }

    if (common) {
        tips.push("Avoid commonly used passwords");
    }


    // Character pool calculation

    let pool = 0;

    if (upper) {
        pool += 26;
    }

    if (lower) {
        pool += 26;
    }

    if (number) {
        pool += 10;
    }

    if (special) {
        pool += 32;
    }


    // Entropy calculation

    let entropy = 0;

    if (pool > 0) {

        entropy = password.length * Math.log2(pool);

    }


    // Password validation

    let valid = password.length >= 8 &&
                upper &&
                lower &&
                number &&
                special &&
                !common;


    if (!valid) {

        result.innerHTML =
            "<h3 class='invalid'>Password is NOT VALID</h3>" +
            "<p>Entropy: " + entropy.toFixed(2) + " bits</p>";

        result.className = "";

        if (tips.length > 0) {

            suggestions.innerHTML =
                "<h3>Suggestions to Improve</h3>" +
                "<ul>" +
                tips.map(tip => "<li>" + tip + "</li>").join("") +
                "</ul>";

        }

        return;

    }


    // Strength classification

    let strength;

    if (entropy < 40) {

        strength = "Weak";

    }

    else if (entropy < 60) {

        strength = "Moderate";

    }

    else {

        strength = "Strong";

    }


    result.innerHTML =
        "<h3 class='valid'>Password is VALID</h3>" +
        "<p>Length: " + password.length + " characters</p>" +
        "<p>Uniqueness: No repeated characters</p>" +
        "<p>Entropy: " + entropy.toFixed(2) + " bits</p>" +
        "<p>Strength: " + strength + "</p>";

    if (strength === "Weak" || strength === "Moderate") {

        suggestions.innerHTML =
            "<h3>Suggestions to Improve</h3>" +
            "<p>Consider using a longer, less predictable password.</p>";

    }

    else {

        suggestions.innerHTML =
            "<h3 class='valid'>Good! All basic checks passed.</h3>";

    }

}