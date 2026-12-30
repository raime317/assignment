// q1: divisible by 3
let num = 9;
if (num % 3 === 0) {
    console.log("number is devisible by 3");
} else {
    console.log("number is not divisible by 3");
}
// q2: even or odd
let n = 7;
if (n % 2 === 0) {
    console.log("even number")    
} else {
    console.log("odd number");
}
// q3: age check
let age = 20;
if (age > 18) {
    console.log("old enough");
} else {
    console.log("too young");
}
// q4: name greeting
let name = prompt("enter your name:");
if (name === "ali") {
    console.log("Hello ali, welcome!");
}
// q5: switch case divisible by 3
let x = 10;
switch (x % 3){
    case 0:
        console.log("number is divisile by 3");
        break;
        default:
            console.log("number is not divisible by 3");
}
// q6: number / uppercase / lowercase
let ch= prompt("enter a character:");
let code = ch.charCodeAt(0);
if (ch >= "0" && ch <= "9"){
    console.log("it is a number");
} else if (code >= 65 && code <= 90){
    console.log("uppercase letter");
} else if (code >= 97 && code <= 122){
    console.log("it is a number");
} else {
    console.log("something else");
}
// q7: calculator 
let num1 = Number(prompt("enter number 1:"));
let num2 = Number(prompt("enter number 2:"));
let op = prompt("enter operator(+, -, *,/,% ):");

switch (op) {
    case "+":
        console.log(num1 + num2);
        break;
case "-":
        console.log(num1 - num2);
        break;
case "*":
        console.log(num1 * num2);
        break;
case "/":
        console.log(num1 / num2);
        break;
case "%":
        console.log(num1 % num2);
        break;
        default:
            console.log("invalid operator");
}
// q:8 time greeting
let time = Number(prompt("enter time:"));
if (time >= 0 && time < 1200){
    console.log("good morning!");
} else if (time >= 1200 && time < 1700){
    console.log("good afternon!");
} else if (time >= 1700 && time < 2100){
    console.log("good evening!");
} else if (time >= 2100 && time < 2359){
    console.log("good night!");
} else {
    console.log("Invalid time");
}
// q:9 leap year
let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0){
console.log(year + " is a leap year");
} else {
    console.log(year + " is not a leap year");
}
// q:10 pasword check
let correctPasword = "abc123";
let userPasword = prompt("enter your pasword:");
 if (userPasword === "" || userPasword === null){
    console.log("please enter your pasord");
 } else if (userPasword === correctPasword === null) {
    console.log("correct! the pasword you enter matches the original pasword");
 } else {
    console.log("incorrect pasword");
 }
// q:11 add else statement
var firstName = "ali";
if (firstName === "fahad"){
    document.write("hello fahad!");
} else {
    document.write("you are not fahad");
}
// q:12 fixed if/else
    var greeting;
    var hour = 13;
    if (hour < 18) {
greeting = "good day";
} else {
   greeting = "good evening";
}
console.log(greeting);
// q:13 larger of two integers
let a = Number(prompt("enter first number:"));
let b = Number(prompt("enter second number:"));
 if (a < b) {
console.log(a + " is larger");
 } else if (b < a) {
console.log(b + " is larger");
 } else {
    console.log("both number are equal");
 }
// q:14 positive negative or zero
let N = Number(prompt("enter a number:"));
 if (N < 0) {
console.log(" positive");
 } else if (N < 0) {
console.log("negative");
 } else {
    console.log("zero");
 }

// q:15 meal time 
let hour = Number(prompt("enter current hour (0-23):"));
 if (hour <= 6 && hour <= 9) {
  console.log("breakfast is served.");  
 } else if (hour <=11 && hour <= 13) {
  console.log("time for lunch.");  
 } else if (hour <= 17 && hour <= 20) {
  console.log("Its dinner time.");  
 } else {
  console.log("sorry, you'll have to wait, or go get a snack.");  
 } 
// q:16 type of variable
let value = "hello";
console.log(typeof value); 
// q:17 vowel check
let char = prompt("enter a charchter:").toLowerCase();
if (char === "a" || char === "e" || char === "i" || char === "0" || char === "u"){
console.log(true);
} else {
    console.log(false);
}
// q:18 comparison operator
console.log(10 != 8); // true
// q:19 switch statement for month
let month = Number(prompt("enter math number (1-12):"));
switch (month){
    case 1:
        alert ("january");
        break;
         case 2:
        alert ("febuary");
        break;
         case 3:
        alert ("march");
        break; 
        case 4:
        alert ("aprail");
        break;
         case 5:
        alert ("may");
        break;
         case 6:
        alert ("june");
        break; 
        case 7:
        alert ("july");
        break; 
        case 8:
        alert ("agust");
        break; 
        case 9:
        alert ("september");
        break;
         case 10:
        alert ("october");
        break;
         case 11:
        alert ("november");
        break; 
        case 12:
        alert ("december");
        break;
        default:
            alert("invalid month")
}
// q20: ternary operator
let u = 16;
let voteable = (age < 18) ? "too young " : "old enough";
console.log(voteable);







