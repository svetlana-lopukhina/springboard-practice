const mythicalCreatures = [
	{name: "Dragon", type: "Fire", lastSeen: "Volcano Valley"},
	{name: "Mermaid", type: "Water", lastSeen: "Coral Caves"},
	{name: "Unicorn", type: "Land", lastSeen: "Enchanted Forest"},
	{name: "Griffin", type: "Air", lastSeen: "Highwind Mountains"},
	{name: "Kraken", type: "Water", lastSeen: "Abyssal Depths"}
];

//first creator water
const firstWaterCreature = mythicalCreatures.find(function
	(creature)
 {
return creature.type === "Water";//check tipe = water
});

console.log(firstWaterCreature.name);

//index  of griffin
const griffinIndex = mythicalCreatures.findIndex(function
	(creature) 
{
return creature.name === "Griffin";//check  name is griffin
});

console.log(griffinIndex);

//findfirst creator seen in forest
const forestCreature = mythicalCreatures.find(function
	(creature)
 {
return creature.lastSeen === "Enchanted Forest";//check location
});

console.log(forestCreature);
