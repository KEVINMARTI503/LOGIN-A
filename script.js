const loginForm = document.getElementById('loginForm');
const calcContainer = document.getElementById('calcContainer');
const loginError = document.getElementById('loginError');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === "admin" && password === "1234") {
        loginForm.parentElement.style.display = "none";
        calcContainer.style.display = "block";
    } else {
        loginError.textContent = "Usuario o contraseña incorrectos";
    }
});

function append(char) {
    document.getElementById('display').value += char;
}

function clearDisplay() {
    document.getElementById('display').value = "";
}

function calculate() {
    try {
        document.getElementById('display').value = eval(document.getElementById('display').value);
    } catch {
        document.getElementById('display').value = "Error";
    }
}