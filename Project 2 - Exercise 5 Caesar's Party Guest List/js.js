const guests = ["ANTONY", "CICERO", "CASSIUS", "CLEOPATRA"];
//step 1
guests.unshift("BRUTUS");
//Question 1. Check guests[0] shouid be "BRUTUS"

//step 2
guests.push("AUGUSTUS", "LUCIA");

//step3
const spartacusIndex = guests.indexOf("SPARTACUS");
//Question 2. indexOf returns -1 when value in't found

//step4
const indexRemove = guests.indexOf("CASSIUS");
guests.splice(indexRemove, 1);

//step5
const specialGuests = guests.slice(0, 3);

//step6
const honoredGuests = guests.slice(0, 3); 
const otherGuests = guests.slice(3); 
otherGuests.sort(); // Sorts the other guests.
const sortedGuests = honoredGuests.concat(otherGuests); // Combines both arrays. 

