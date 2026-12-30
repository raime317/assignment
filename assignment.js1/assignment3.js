 //--question1--
 var name = prompt("please enter your name")  
alert("hi, " + name);
 //--question2--
 var num = prompt("enter a number to print its multiplication table", "5");
 if (!num) {
    num = 5;
 }
document.write("multiplication table of " + num + " <br><br>") 
for (var i= 1; i <= 10; i++) {
    document.write(num + "x"  + i + "=" + num *i + "<br>")
}
//--question3--
var city = prompt("please enter your city");
if (city === "karachi") {
    alert("welcome to city of lights");
}
//--question4--

var gender = prompt("enter your gender (male/female)");
if (gender === "male") {
    alert("good morning sir");
} else if (gender === "female"){
    alert("good morning ma'am");
}
//--question5--
var color = prompt("enter signal color");
if (color === "red") {
    alert("vehicles must stop");
} else if (color === "yellow") {
    alert("vehicles should get ready to move");
} else if (color === "green") {
    alert("vehicles can move now");
}
//--question6--
var maxAge = number(prompt("enter max age"));
var age = number(prompt("enter current age"));
if (age <= maxAge) {
    alert("you are welcome");
}
//--question7--
var fuel = Number (prompt("remaining fuel in litters"));
if (fuel< 0.25) {
    alert("please refill the fuel in your car");
}
//--question8--











//--question9--
var s1 = num(prompt("marks of subject 1"));
var s2 = num(prompt("marks of subject 2"));
var s3 = num(prompt("marks of subject 3"));
var total = num(prompt("total marks of all subjects", "300"));

var obtained = s1 + s2 + s3
var per = obtained / total * 100;
var grade, remarks;
if (per >= 80) {
    grade = "A-one";
    remarks = "Excelent";   
}  else if (per >= 70) {
    grade = "A";
    remarks = "Good";   
} else if (per >= 60) {
    grade = "B";
    remarks = "you need to improve";   
} else {
    grade = "fail";
    remarks = "sorry";   
}

document.write("<h2>Marks Sheet</h2>");
document.write("Total marks: " + total + "<br>");
document.write("marks obtained: " + obtained + "<br>");
document.write("percentage: " + per.toFixed(2) + "%<br>");
document.write("grade: " + grade + "<br>");
document.write("remarks: " + remarks);


//--question10--
var item1= (prompt("Name of item 1"));
var item2 = (prompt("Name of item 2"));
var price1 = Number(prompt("price of " + item1));
var price2 = Number(prompt("price of " + item2));
var qty1 = Number(prompt("Quantity of " + item1));
var qty2 = Number(prompt("Quantity of " + item2));
var shipping = Number(prompt("Shipping charges"));

var total = price1 * qty1 + price2 + qty2 + shipping;

document.write("<h2>Shopping cart</h2>");
document.write("price of  " + total + "<br>");
document.write("quantity of " + obtained + "<br>");
document.write("price of " + per.toFixed(2) + "%<br>");
document.write("quantity of  " + grade + "<br>");
document.write("shipping charges " + remarks);
document.write( "total cost of your order is " + total + "PKR<br>")
if (total > 2000) {
    var discount = total - total * 10 / 100;
    document.write("Discount price is " + discount + "PKR")
}

//--question11--
var secret = 7;
var guess = Number(prompt("gues the secret number (1 to 10)"));
 if (guess === secret ) {
    alert ("bingo! correct answer ");
 } else if (guess === secret + 1 || guess === secret - 1){
    alert("close enough to the correct answer");
 }
//--question12--
var n = Number(prompt("enter a number"));
if (n % 3 === 0) {
    alert("number is divisible by 3 ");
} 

//--question13--
let teamA = prompt("enter name of Team A:");
let scoreA=number (prompt("enter total score of " + teamA + ":"));

let teamB = prompt("enter name of team B:");
let scoreB =(prompt("Ener total score of " + teamB + ":"));
    
    

if(scoreA > scoreB){
    alert(teamA + "have won the game");
} else if (scoreB > scoreA) {
    alert(teamB + "have won the game ");
} else {
    alert("the game is a tie");
}

//--question14--
let a = "pakistan";
let b = 92;
let c = true;
if (typeof a === "string") {
    alert(a + " is a string");
}
if (typeof b === "number") {
    alert(b + "is a number")
}
if (typeof c === "boolean") {
    alert(c + " is a boolean");
}
//--question15--
let num = number(prompt("enter a number:"))
if (num % 2 === 0) {
    alert(num + "is an even number");
} else {
    alert(num + " is an odd number");
}
//--question16--
let t = Number(prompt("enter temperature:"));

if(t > 40){
    alert("it is too hot outside.");
} else if (t > 30) {
    alert("the weather today is normal." );
} else if (t > 20) {
    alert("today's weather is cool.");
} else if(t > 10){
    alert("OMG! today's weather is so cool.");

} else {
    alert("it is freezing cold!");
}
//--question17--
let num1 = number(prompt("enter first number:"));
let num2 = number(prompt("enter second number:"));
let op = prompt("enter operation(+, -, *,/, %):");
if(op === "+") {
    alert("result: " + (num1 + num2));
} else if(op === "-") {
    alert("result: " + (num1 + num2))
} else if(op === "*") {
    alert("result: " + (num1 * num2))
} else if(op === "/") {
    alert("result: " + (num1 / num2))
} else if(op === "%") {
    alert("result: " + (num1 % num2))
} else {
    alert("invalid operation");
}
//--question18--
let day = prompt("enter day name");

if(day === "saturday") {
    alert("it's weekend");
} else if(day === "sunday") {
    alert(" yay! it's a holiday" )
} else if(day === "monday" || day === "tuseday" || day === "thursday" || day === "friday") {
    alert("its a weak day");
} else {
    alert("invalid day");
}
//--question19--
let score = Number(prompt("enter your score:"));

if (score > 50) {
    alert("you are passed");
} else {
    alert("try again!");
}
//--question20--
let A =Number (prompt("enter first number"));
let B =Number (prompt("enter second number"));

if(a > b) {
    alert("the greatest number of " + a + " and " + b + " is " + a);
} else if(b > a) {
     alert("the greatest number of " + a + " and " + b + " is " + b);
} else {
    alert( a + " and " + b + " are equal");
}
//--question21--
let code = prompt("enter language code");
if (code === "es") {
    alert("hola, mundo");
} else if (code === "de") {
    alert("hello, welt");
} else if (code === "fr") {
    alert("bonjour, le monde");
} else  {
    alert("hola, world");
}
//--question22--
let num = Number(prompt("enter a number:"));
 if( num > 0) {
    alert (num + " is a positive number");
 }  else if( num < 0) {
    alert (num + " is a  negative number");
 } else {
    alert ("zero is neither  positive  or negative");
 }
//--question23--
let num = Number(prompt("please enter a number"));
let noun = prompt("please enter a noun");
if (num === 1) {
    alert(num + " " + noun);
} else {
    alert(num + " " + noun + "s");
}
