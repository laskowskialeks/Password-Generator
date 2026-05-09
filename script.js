/* global document */

const letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

const numbers = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
];

const symbols = [
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

const output1El = document.querySelector("#password-one");
const output2El = document.querySelector("#password-two");
const generateBtnEl = document.querySelector("#generate-btn");
const passwordLengthEl = document.querySelector("#password-length");
const includeNumbersEl = document.querySelector("#include-numbers");
const includeSymbolsEl = document.querySelector("#include-symbols");

function generatePassword() {
  let availableCharacters = [...letters];

  if (includeNumbersEl.checked) {
    availableCharacters = availableCharacters.concat(numbers);
  }

  if (includeSymbolsEl.checked) {
    availableCharacters = availableCharacters.concat(symbols);
  }

  const passwordLength = Number(passwordLengthEl.value);
  let pass = "";

  for (let i = 0; i < passwordLength; i++) {
    pass +=
      availableCharacters[Math.floor(Math.random() * availableCharacters.length)];
  }

  return pass;
}

function renderPasswords() {
  output1El.textContent = generatePassword();
  output2El.textContent = generatePassword();
}

function copyText(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.append(textArea);
  textArea.select();
  document.execCommand("copy");
  textArea.remove();
}

function copyPassword(event) {
  const password = event.target.textContent;

  if (!password) {
    return;
  }

  copyText(password);

  event.target.textContent = "Copied!";

  setTimeout(function resetPasswordText() {
    event.target.textContent = password;
  }, 1000);
}

generateBtnEl.addEventListener("click", renderPasswords);
output1El.addEventListener("click", copyPassword);
output2El.addEventListener("click", copyPassword);
