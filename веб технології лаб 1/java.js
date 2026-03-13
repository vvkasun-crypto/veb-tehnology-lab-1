
function generatePassword(){

// отримуємо довжину пароля з input
let length = document.getElementById("passLength").value;

// перевірка введення
if(length <= 0 || length == ""){
alert("Введіть правильну довжину");
return;
}

// набір символів для генерації
let chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

let password="";

// цикл генерації символів
for(let i=0;i<length;i++){

let randomIndex=Math.floor(Math.random()*chars.length);

password+=chars[randomIndex];

}

// виведення результату
document.getElementById("passwordResult").innerHTML =
"Пароль: "+password;

}




function digitSum(num){

let sum=0;

// цикл знаходження суми цифр
while(num>0){

sum+=num%10;

num=Math.floor(num/10);

}

return sum;

}

function findMaxDigitSum(){

// отримуємо введені числа
let input=document.getElementById("numberinput").value;

// перевірка введення
if(input==""){
alert("Введіть числа");
return;
}

// перетворюємо рядок у масив чисел
let arr=input.split(" ").map(Number);

// беремо перше число як початкове
let maxNum=arr[0];

let maxSum=digitSum(arr[0]);

// перебір всіх чисел
for(let i=1;i<arr.length;i++){

let sum=digitSum(arr[i]);

// якщо сума більша — оновлюємо
if(sum>maxSum){

maxSum=sum;

maxNum=arr[i];

}

}

// виведення результату
document.getElementById("resultNumbers").innerHTML=
"Число: "+maxNum+"<br>Сума цифр: "+maxSum;

}




function secondSmallest(){

// отримуємо масив чисел
let input=document.getElementById("arrayInput").value;

// перевірка введення
if(input==""){
alert("Введіть числа");
return;
}

// створюємо масив
let arr=input.split(" ").map(Number);
console.log(arr)
// перевірка кількості чисел
if(arr.length<2){
alert("Потрібно мінімум 2 числа");
return;
}

// сортування масиву
arr.sort(function(a,b){

return a-b;

});

// друге число після сортування
let second=arr[1];

// виведення результату
document.getElementById("resultArray").innerHTML=
"Друге найменше число: "+second;

}