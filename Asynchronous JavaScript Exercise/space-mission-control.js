// Task 1: Declare The Task Array and The Interval ID
// TODO: Begin by declaring an array to hold your one-time tasks (`oneTimeTasks`) and variables for any interval IDs you'll need for continuous tasks (`monitoringTaskId`).
//Array и ID интервала
let oneTimeTasks = [];
let monitoringTaskId = null;

// Task 2: Add One-Time Task Function 
// TODO: Write a function named `addOneTimeTask` that accepts a function (`func`) and a delay (`delay`) as parameters. This function should add an object containing both parameters into the `oneTimeTasks` array.
//Добавление одноразовой задачи
function addOneTimeTask(func, delay) {
oneTimeTasks.push({ func, delay });
}
// Task 3: Run One-Time Tasks Function
// TODO: Create a function named `runOneTimeTasks` that iterates over the `oneTimeTasks` array and uses `setTimeout` to schedule each task according to its delay.
//Запуск одноразовых задач
function runOneTimeTasks ()
{
	for (const oneTimeTask of oneTimeTasks)
	{
		setTimeout(oneTimeTask.func, oneTimeTask.delay);
	}
}

// Task 4: Start Monitoring Function
// TODO: Write a function named `startMonitoring` that uses `setInterval` to simulate continuous monitoring. This function should print a message every few seconds and store the interval ID in `monitoringTaskId`.
//Запуск мониторинга
function startMonitoring() {
monitoringTaskId = setInterval(() => {
console.log("Monitoring system...");
}, 2000);
}
// Task 5: Stop Monitoring Function
// Остановка мониторинга
function stopMonitoring() {
clearInterval(monitoringTaskId);
console.log("Monitoring stopped.");
}// TODO: Implement a function named `stopMonitoring` that stops the continuous monitoring by using `clearInterval` on `monitoringTaskId`.


// Task 6: Start Countdown Function
// TODO: Create a function named `startCountdown` that takes a duration parameter. Use `setInterval` to decrease the countdown every second and print the remaining time. Use `clearInterval` to stop the countdown when it reaches zero, printing a "Liftoff!" message.
//Обратный отсчёт
function startCountdown(duration) {
let timeLeft = duration;
const countdownId = setInterval(() => {
console.log(`Time left: ${timeLeft}`);
timeLeft--;

if (timeLeft < 0) {
clearInterval(countdownId);
console.log("Liftoff 🚀");
}
}, 1000);
}

// Task 7: Schedule Pre-Launch Activities and Launch
// TODO: Use the functions you've created to schedule the pre-launch system check, start and stop monitoring, and execute the countdown. Make sure to adjust the delays appropriately to simulate a real mission timeline.
function scheduleMission() {
// старт мониторинга
startMonitoring();

// через 5 сек проверка
addOneTimeTask(function () {
console.log("Pre-launch system check complete.");
}, 5000);

// через 10 сек остановка мониторинга
addOneTimeTask(stopMonitoring, 10000);

// через 15 сек запуск countdown
addOneTimeTask(function () {
startCountdown(5);
}, 15000);

//8. ЗАПУСК всех задач. 
runOneTimeTasks();
}
scheduleMission(); // Starts the mission.

