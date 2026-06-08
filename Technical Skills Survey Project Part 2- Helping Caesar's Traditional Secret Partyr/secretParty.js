//Step1
//alphabet for random letters
const alphabet = "abcdefghijklmnopqrstuvwxyz";

// Step2
// encrypt message
function encrypt(message, shiftValue) {
// normalize shift
shiftValue = ((shiftValue % 26) + 26) % 26;
let result = "";
let count = 0;
for (let i = 0; i < message.length; i++) {
let char = message[i];


// lowercase
if (char >= "a" && char <= "z") {
let base = "a".charCodeAt(0);
let code =
((char.charCodeAt(0) - base + shiftValue) % 26) + base;
result += String.fromCharCode(code);
count++;
}


// uppercase
else if (char >= "A" && char <= "Z") {
let base = "A".charCodeAt(0);
let code =
((char.charCodeAt(0) - base + shiftValue) % 26) + base;
result += String.fromCharCode(code);
count++;
}


// other symbols
else {
result += char;
}


// Step3
// add random letter after 2 letters
if (count === 2)
     {
let rand =
alphabet[Math.floor(Math.random() * alphabet.length)];
result += rand;
count = 0;
}
}
return result;
}


// Step 4
// decrypt message
function decrypt(message, shiftValue) {
// normalize shift
shiftValue = ((shiftValue % 26) + 26) % 26;
let filtered = "";
let count = 0;
// remove every 3rd character
for (let i = 0; i < message.length; i++) {
count++;
if (count !== 3) {
filtered += message[i];
}
if (count === 3) {
count = 0;
}
}
let result = "";
//shift back
for (let i = 0; i < filtered.length; i++) {
let char = filtered[i];
//lowercase
if (char >= "a" && char <= "z") {
let base = "a".charCodeAt(0);
let code =
((char.charCodeAt(0) - base - shiftValue + 26) % 26) + base;
result += String.fromCharCode(code);
}
//uppercase
else if (char >= "A" && char <= "Z") {
let base = "A".charCodeAt(0);
let code =
((char.charCodeAt(0) - base - shiftValue + 26) % 26) + base;
result += String.fromCharCode(code);
}
//others symbols
else {
result += char;
}
}
return result;
}


//Step 5
//to check
let test = encrypt("HELLO", 3);
console.log(test);
console.log(decrypt(test, 3));
