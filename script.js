const password = document.getElementById("password");
const bar = document.getElementById("bar");
const strengthText = document.getElementById("strength-text");

password.addEventListener("input", () => {

    let pass = password.value;
    let score = 0;

    if(pass.length >= 8) score++;
    if(/[A-Z]/.test(pass)) score++;
    if(/[a-z]/.test(pass)) score++;
    if(/[0-9]/.test(pass)) score++;
    if(/[!@#$%^&*]/.test(pass)) score++;

    if(score <= 2){
        bar.style.width = "33%";
        bar.style.background = "red";
        strengthText.innerHTML = "Weak Password";
    }
    else if(score <= 4){
        bar.style.width = "66%";
        bar.style.background = "orange";
        strengthText.innerHTML = "Medium Password";
    }
    else{
        bar.style.width = "100%";
        bar.style.background = "green";
        strengthText.innerHTML = "Strong Password";
    }
});