const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];

// Create a new array using map
// Создаём новый массив с помощью map
const newUsers = users.map(function(user) {

// Return a new object for each user
// Возвращаем новый объект для каждого пользователя
return {

// Combine first and last name
// Объединяем имя и фамилию
fullName: user.firstName + " " + user.lastName,

// Check points and assign status
// Проверяем баллы и задаём статус
membershipStatus: user.points > 100
? "Premium" // If >100 → Premium
: "Standard" // Если ≤100 → Standard
};
});


console.log(newUsers);
