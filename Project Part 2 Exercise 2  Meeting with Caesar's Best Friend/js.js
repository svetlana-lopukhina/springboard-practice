const friend = "BRUTUS";
const shiftValue = 3;
//step 1 Store the Latin alphabet in a variable with all letters in lowercase
const alphabet = "abcdefghijklmnopqrstuvwxyz";
// step 2 get first letter lowercase
const firstLetter = friend[0];
const index = alphabet.indexOf(firstLetter.toLowerCase()); //find index
//step 3 shift index
const shiftedIndex = index + shiftValue;
// step4 alphabet length
const alphabetLength = alphabet.length;
//step5 wrap around
const newIndex = (index + shiftValue) % alphabetLength;
const encryptedFirstLetter = alphabet[newIndex];

// step 6 slice teaser from messge
const encryptedMessage = "EUXWXV";
const teaser = encryptedMessage.slice(0, 3);



//Questian 1- result is 1 because counting starts from 0
//First letter have index 0 and second letter have index 1

//Questian 2 - It helps alphabet start again from the begining 
//if the number is too big