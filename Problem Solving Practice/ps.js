function fizzBuzz (n) //function prints from 1 to n 
{
    // check if n is a valid number 1-99
  if (!Number.isInteger(n) || n < 1 || n >= 100)
  {
    console.error("Error");
    return; //stop function
  }

  //loop 1 to n
  for (let i = 1; i <= n; i++)
  {
    const remainderBy3 = i % 3;
    const remainderBy5 = i % 5;

    if (remainderBy3 === 0 && remainderBy5 === 0)
    {
      console.log("FizzBuzz");
    }
    else if (remainderBy3 === 0)
    {
      console.log("Fizz");
    }
    else if (remainderBy5 === 0)
    {
      console.log("Buzz");
    }
    else
    {
      console.log(i);
    }
  }
}
//test
fizzBuzz(0);
fizzBuzz(100);
fizzBuzz(16);

//counts how many times each letter appear
function letterCount (word)
{
  const alphabet = "abcdefghijklmnopqrstuvwxyz";


  //check if input is string
  if (typeof word !== "string")
  {
    console.error("Error");
    return; //stop if not a string
  }

  //check all are letters 
  for (const letter of word)
  {
    if (!alphabet.includes(letter.toLowerCase()))
    {
      console.error("Error");
      return; //stop if non letter found
    }
  }

  let letterCounts = {};

  for (let letter of word)
  {
    let lowerCaseLetter = letter.toLowerCase();

    // If the letter is already in the dictionary, increment its count
    if (letterCounts[lowerCaseLetter] !== undefined)
    {
      letterCounts[lowerCaseLetter]++;
    }
    else
    {
      letterCounts[lowerCaseLetter] = 1;
    }
  }

  return letterCounts;
}
//test 
letterCount("Caesar42"); //error?
console.log(letterCount("Caesar")); 
console.log(letterCount("AAbaBa"));
