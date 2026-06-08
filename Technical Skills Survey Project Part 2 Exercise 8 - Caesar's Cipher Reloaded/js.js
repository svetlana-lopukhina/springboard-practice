const friend = "BRUTUS";
const shiftValue = 3;
const alphabet = "abcdefghijklmnopqrstuvwxyz";
//step1
//encrypts only one letter
function encryptLetter (letter, shiftValue) {
 let index = alphabet.indexOf(letter); //find letter position
 let newIndex = (index + shiftValue) % alphabet.length;// move forward
 return alphabet[newIndex];//return new letter
}

//step2
//encrypts whole word
function encryptMessage (word, shiftValue) {
     let encryptedResult = "";//empty string
  for (let i = 0; i < word.length; i++)
  {
    encryptedResult += encryptLetter(word[i], shiftValue);
  }
  return encryptedResult; //return encrypted word 
}

//step3
//decrypt one letter
function decryptLetter (letter, shiftValue)
{
  let index = alphabet.indexOf(letter);//find position
  let newIndex = (index - shiftValue + alphabet.length) % alphabet.length;//move backward
  return alphabet[newIndex];//return originalletter
}

//step4
//decryptwhole word
function decryptMessage (word, shiftValue) {
    let decryptedResult = "";//empty string
  for (let i = 0; i < word.length; i++)
  {
    decryptedResult += decryptLetter(word[i], shiftValue);//decrypt each letter
  }
  return decryptedResult;//return original word
}
let lowerFriend = friend.toLowerCase ();//made lowercase
let encrypted = encryptMessage(lowerFriend, shiftValue);
console.log('Encrypted:', encrypted);// show encrypted word

let decrypted = decryptMessage(encrypted, shiftValue);
console.log('Decrypted:', decrypted);//show decrypted word 
//Question 
//he will get BRUTUS back. decryptMessage reverses the shift from encryptMessage