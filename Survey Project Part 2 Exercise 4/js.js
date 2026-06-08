let location;
if (emblemClue1 === "Eagle")
{
  location = "Forum";
}
else if (emblemClue1 === "Lion")
{
  location = "Colosseum";
}
else
{
  location = "Villa";
}

if (emblemClue2 === "Laurel" && location === "Forum")
{
  location += " of Augustus";
}
else if (emblemClue2 === "Grapes" || location === "Villa")
{
  location += " of Pompey";
}


switch (emblemClue3)
{
  case 7:
    location += " North";
    break;
  case 3:
    location += " South";
    break;
  case 9:
    location += " East";
    break;
  case 4:
    location += " West";
    break;
}
console.log(location);

//Question 
//== converts types before compaaring while === checks both type and value
