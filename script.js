const passwordField = document.getElementById("password");
const lengthInput = document.getElementById("length");
const lowercaseCheckbox = document.getElementById("lowercase");
const uppercaseCheckbox = document.getElementById("uppercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?/";

function getRandomChar(str) {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  const index = array[0] % str.length;
  return str.charAt(index);
}

function generatePassword() {
  const length = parseInt(lengthInput.value, 10);

  if (isNaN(length) || length < 4 || length > 64) {
    alert("Password length must be between 4 and 64.");
    return;
  }

  const useLower = lowercaseCheckbox.checked;
  const useUpper = uppercaseCheckbox.checked;
  const useNumbers = numbersCheckbox.checked;
  const useSymbols = symbolsCheckbox.checked;

  if (!useLower && !useUpper && !useNumbers && !useSymbols) {
    alert("Select at least one character type.");
    return;
  }

  let allChars = "";
  let password = "";

  if (useLower) {
    allChars += LOWERCASE;
    password += getRandomChar(LOWERCASE);
  }
  if (useUpper) {
    allChars += UPPERCASE;
    password += getRandomChar(UPPERCASE);
  }
  if (useNumbers) {
    allChars += NUMBERS;
    password += getRandomChar(NUMBERS);
  }
  if (useSymbols) {
    allChars += SYMBOLS;
    password += getRandomChar(SYMBOLS);
  }

  while (password.length < length) {
    password += getRandomChar(allChars);
  }

  password = password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");

  passwordField.value = password;
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  const value = passwordField.value;
  if (!value) return;

  navigator.clipboard.writeText(value).then(() => {
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1000);
  });
});

generatePassword();
