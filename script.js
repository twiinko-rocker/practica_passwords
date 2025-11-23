// Referencias a elementos
const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const form = document.getElementById("passwordForm");

const lengthRange = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercaseCb = document.getElementById("uppercase");
const lowercaseCb = document.getElementById("lowercase");
const numbersCb = document.getElementById("numbers");
const symbolsCb = document.getElementById("symbols");
const noRepeatCb = document.getElementById("noRepeat");

const strengthText = document.getElementById("strength");

// Actualizar número que muestra la longitud
lengthRange.addEventListener("input", () => {
    lengthValue.textContent = lengthRange.value;
    updateStrength(); 
});

// Generar contraseña al enviar el formulario
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const length = parseInt(lengthRange.value, 10); // Longitud deseada

    // Conjuntos de caracteres
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()-_=+[]{};:,.<>?/";

    let chars = "";

    if (uppercaseCb.checked) chars += upper;
    if (lowercaseCb.checked) chars += lower;
    if (numbersCb.checked) chars += numbers;
    if (symbolsCb.checked) chars += symbols;

    // Validación: al menos un tipo seleccionado
    if (chars.length === 0) {
        alert("Selecciona al menos un tipo de carácter.");
        return;
    }

    let password = "";
    let lastChar = ""; // Para evitar repeticiones

    for (let i = 0; i < length; i++) {
        let randomChar; // Carácter aleatorio generado
        do { // Evitar repeticiones si está seleccionado
            const index = Math.floor(Math.random() * chars.length); // Índice aleatorio
            randomChar = chars[index]; // Carácter en ese índice
        } while (noRepeatCb.checked && randomChar === lastChar); // Repetir si es igual al último

        password += randomChar;
        lastChar = randomChar;
    }

    passwordInput.value = password;
    updateStrength();
});

// Copiar contraseña al portapapeles
copyBtn.addEventListener("click", function () {
    const pwd = passwordInput.value;
    if (!pwd) {
        alert("Primero genera una contraseña.");
        return;
    }

    navigator.clipboard.writeText(pwd)
        .then(() => alert("Contraseña copiada al portapapeles"))
        .catch(() => alert("No se pudo copiar la contraseña."));
});

// Estimar fuerza de forma muy simple
function updateStrength() {
    const length = parseInt(lengthRange.value, 10); // Longitud deseada
    let score = 0;

    if (length >= 8) score++;
    if (length >= 12) score++;
    if (length >= 16) score++;

    if (uppercaseCb.checked && lowercaseCb.checked) score++;
    if (numbersCb.checked) score++;
    if (symbolsCb.checked) score++;

    if (score <= 2) strengthText.textContent = "Baja";
    else if (score <= 4) strengthText.textContent = "Media";
    else strengthText.textContent = "Alta";
}