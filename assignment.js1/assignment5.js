//--question1---
for (var i=1; i<=5; i++) {
    document.write("Hello World<br>");

}
document.write("<br>")
//--question2---
for (var i = 1; i <= 10; i++) {
    document.write(i+ "<br>");
}
document.write("<br>")
//--question3---
var num=(prompt("Enter table number"))
for(var i=1; i<=10; i++){
    document.write(num + "x" +  + i + "=" + i *num +"<br>");
}
document.write("<br>")
//--question4---
var A =["Nokia", "Samsung", "Apple","Sony", "Huwaie"];
for (var i=0; i < A.length; i++ ) {
document.write(A[i] + "<br>")
}
document.write("<br>")
//--question5--
var fruits=["apple","banana","mango","orange","strawberry"]
for (var i=0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>")
}
document.write("<br>")
for (var i=0; i <fruits.length; i++) {
document.write("Elements at index" + i + " is " + fruits[i] + "<br>");
}
document.write("<br>")
//--question6--
var n= prompt("enter number of item");
var items = [];
 
for (var i = 0; i < n; i++) {
    items[i] - prompt("enter value for index" + i);
}
for (var i=0; i < items.length; i++) {
document.write("Elements at index" + i + " is " + items[i] + "<br>");
}
document.write("<br>")
//--question7--
// a. counting
document.write("<br>Counting:<br><br>");
for (var i = 1; i <= 15; i++) {
    document.write(i + ",");
}
// b. reverse counting
document.write("<br> Reverse Counting:<br><br>");
for (var i = 10; i >= 1; i--) {
    document.write(i + ",");
}
// c.Even
document.write("<br>Even:<br><br>");
for (var i = 0; i <= 20; i+=2) {
    document.write(i + ",");
} 
// d.Odd
document.write("<br>Odd:<br><br>");
for (var i = 1; i <= 19; i+=2) {
    document.write(i + ",");
}
// e. Series
document.write("<br>Series:<br><br>");
for (var i = 2; i <= 20; i+=2) {
    document.write(i + "k,");
}
document.write("<br>")
//--question8--
var A = ["cake", "apple pie", "cookie", "chips", "patties"]

 var search = prompt("enter item to search")
 var found = false;
  
for(var i = 0; i < A.length; i++) {
    if (A[i] == search ) {
        found = true;
    }
}
if (found) {
    alert(search + " is found in the list");
} else {
     alert(search + " is  not found in the list"); 
}
document.write("<br>")
//--question9--

var A = [24, 53, 78, 91, 12]
var largest = A[0];

for(var i = 0; i < A.length; i++) {
    if (A[i] > largest ) {
        largest = A[i];
    }
}
document.write("Array item: " + A + "<br>" );
document.write("The largest number is " + largest);

document.write("<br>")
//--question10---
{
var A = [24, 53, 78, 91, 12]
var smallest = A[0];

for(var i = 0; i < A.length; i++) {
    if (A[i] < smallest ) {
        smallest = A[i];
    }
}
document.write("Array item: " + A + "<br>" );
document.write("The smallest number is " + smallest);
}
document.write("<br>")
//--question11---

    {
var A = [24, 53, 78, 91, 12]
var smallest = A[0];
var largest = A[0];

for(var i = 0; i < A.length; i++) {
    if (A[i] < smallest ) {
        smallest = A[i];
    }
        if (A[i] > largest ) {
        largest = A[i];
    }
}
}
document.write("Array item: " + A + "<br>" );
document.write("The smallest number is " + smallest + "<br>");
document.write("The largest number is " + largest);

document.write("<br>")
//--question12--
for (var i= 5; i <= 100; i+=5) {
    document.write(i + ", ")
}
document.write("<br>")
//--question13--

var students = ["ali", "sami", "taha", "inam"];
var scorse = [58, 73, 89, 90];
document.write("<table border='1' >")
document.write("<tr><th>students</th><th>scores</th></tr>");
    for (var i = 0; i < students.length; i++) {
        document.write("<tr><td>" + students[i] + "</td><td>" + scorse[i] + "</td></tr>");
    }
document.write("</table>")

document.write("<br>")

//--question14--

var scorse = [12, 45, 3, 22, 34, 50];
var stop =prompt("enter stop value");

for(var i = 0; i < scorse.length; i++) {
    document.write(scorse[i] + ", ");
 if (scorse[i] == stop ) {
        break;
    }
}
document.write("<br>");
//--question15--
var A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
var smallest = A[0]

for(var i = 0; i < A.length; i++) {
    for(var j = 0; j < A[i].length; j++) {
    document.write (A[i][j] + " " ); 
    }
    document.write("<br>");
}
//--question16--
var num = prompt("Enter a number");
while (num > 0) {
    document.write(num + "<br>");
    num = num - 0.5;
}
document.write("<br>");
//--question17--
for (var i = 0; i <= 20; i++) {
    if (i % 2 == 0) {
        document.write(i + " is even <br>");
    } else {
        document.write(i + "is odd<br>");
    }
}
document.write("<br>");
//--question18--
var product = 1;
for (var i = 1; i <=7; i += 2 ) {
    product = product * i;
}
document.write("the product of the odd integers from 1 to 7 is " + product)
document.write("<br>");
//--question19--
var stars = prompt("enter initial number of starts");

for (var i = stars; i >= 1; i--) {
    for ( var j = 1; j <= i; j++) {
        document.write("*")
    }
    document.write("<br>");
}
//--question20--

var lines = prompt("enter number of lines")
// a. 5 stars
for (var i = 1; i <= lines; i++) {
    for(var j = 1; j <= 5; j++) {
        document.write("*")
    }
    document.write("<br>");
}
document.write("<br>");

// b. 

for (var i = 1; i <= lines; i++) {
    for(var j = 1; j <= i; j++) {
        document.write("*")
    }
    document.write("<br>");
}
document.write("<br>");
// c. 


var lines = prompt("enter number of lines")
// a. 5 stars
for (var i = lines; i >= 1; i--) {
    for(var j = 1; j <= i; j++) {
        document.write("*")
    }
    document.write("<br>");
}




