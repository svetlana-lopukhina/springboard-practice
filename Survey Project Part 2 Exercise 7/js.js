//step1
//const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//step 2
const friend = "BRUTUS";
const shiftValue = 3;
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let encryptedName = "";

for (let i = 0; i < friend.length; i++)
{
  const letter = friend[i];
  const index = alphabet.indexOf(letter);
  const newIndex = (index + shiftValue) % alphabet.length;
  encryptedName += alphabet[newIndex];
}
console.log(encryptedName);
//question 1
//using loop allows me to automatically process every letter
//question 2
//% alphabet.length ensures that if shift goes past Z it wraps around to the begining of the alphabet
// and  it keeps index within alphabet range
