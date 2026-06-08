// task 1
let task1 = document.getElementById('task1');
task1.innerText = 'Use innerText to change this content.';

//task 2
let task2 = document.getElementById('task2');
task2.innerHTML = '<button>submit</button>';

//task3
document.body.style.backgroundColor = '#232323';

//task4
let item = document.getElementsByClassName('item');
for (let i = 0; i < item.length; i++) {
    item[i].style.border = '2px solid pink';
}

//task5
let task5 = document.getElementById('task5');
task5.href = 'https://www.springboard.com';

//task6
 let task6 = document.getElementById('task6');
 task6.value = 'DOM Master';

 //task7
 let task7 = document.getElementById('task7');
 task7.classList.add('new-class');

 //task8
 let task8 = document.getElementById('task8');
 let button = document.createElement('button');
 button.innerText = 'I am a new button';
 task8.appendChild(button);

 //task9

let task9 = document.getElementById('task9');
task9.parentNode.removeChild(task9);