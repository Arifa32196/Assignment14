// Question 01
var city = prompt("Enter your city name : ")
if (city == "karachi"){
    alert("Welcome to city of lights!")
}
// Question 02
var gender = prompt("Enter your gender : ")
if (gender == "Male"){
    alert("Good Morning Sir")
}
else if(gender == "female"){
    alert("Good Morning Mam")

}
// Question 03
 var color = prompt("Enter the traffic signal colors:");

    if (color) {
      

      if (color === "red") {
        alert("Stop! The signal is red.");
      } else if (color === "yellow") {
        alert("Ready to go! The signal is yellow.");
      } else if (color === "green") { 
        alert("Go! The signal is green.");
      } else {
        alert("Invalid color. Please enter red, yellow, or green.");
      }
    } else {
      alert("You didn’t enter any color!");
    }
// Question 04
var fuel = prompt("Enter the number of fuel remining in your car : ")
if (fuel < 0.25){
  alert("please refill the fuel in your car!")
}
var a = 4
if (++a === 5){
  alert("Given condition for variable a is true")
}
var b = 82
if (b++ === 83){
  alert("Given condition for variable b is true")
}
var c = 12
if (c++ === 13){
  alert("Condition 1 is true")
}
if (c === 13){
  alert("Condition 2 is true")
}
if (++c < 14){
  alert("Condition 3 is true")
}
if (c === 4){
  alert("Condition 4 is true")
}
var materialcost = 2000
var laborcost = 2000
var totalcost = materialcost + laborcost
if (totalcost === laborcost+materialcost){
  alert("The cost equals")
}
if (true){
alert("True")
}
if (false){
alert("false")
}
if("car" < "cat"){
  alert("Car is smaller than cat")
}
// Question 06
var sub1 = +prompt("Enter Obtained marks in subject1 : ")
var sub2 = +prompt("Enter Obtained marks in subject2 : ")
var sub3 = +prompt("Enter Obtained marks in subject3 : ")
var totalmarks = +prompt("Enter total marks of all subjects : ")
var marksobtained = sub1 + sub2 + sub3 
var percen = (marksobtained/totalmarks)*100
var grade , remarks
if ( percen >= 80){
  grade = "A-one"
remarks = "Excellent"
}
else if (percen >= 70) {
   grade = "A"
   remarks = "Good"
}
else if (percen >= 60){
  grade = "B"
  remarks = "You need to improve"
}
else if (percen < 60){
  grade = "Fail"
  remarks = "Sorry"
}

document.write("<br> <b> <h2> Mark Sheet </h2> </b>")
document.write(" <br> Total Marks : " + totalmarks)
document.write(" <br> Marks Obtained : " + marksobtained)
document.write(" <br> Percentage : " + percen + "%")
document.write(" <br> Grade : " + grade )
document.write(" <br> Remarks : " + remarks)

// Question 07
var guessnum = 7
var secretnum = prompt("Enter the secret number : ")
if (guessnum == secretnum){
  alert("Bingo! Correct Answer")
}
num++
if (num  == secretnum ){
  alert("Close enough to the correct answer")
}

// Question 08
var Num = +prompt("Enter the Number : ")
if (Num % 3 === 0){
  alert("The number is divisible by 3")
}
else{
  alert("The number is not divisible by 3")
}

// Question 09
var num = +prompt("Enter the number if you want to know whether the number is even or odd? ")
if (num % 2 === 0){
  alert("The enter number is even!")
}
else {
  alert("The enter number is odd!")
}

// Question 10
var temp = prompt("Enter the temperature of your area :")
if (temp > 40){
  alert("It is too hot outside!")
}
else if (temp > 30){
  alert("The weather today is Normal!")
}
else if (temp > 20){
  alert("Today's weather is Cool!")
}
else if (temp > 10){
  alert("OMG! today's weather is so cool!")
}
else{
  alert("you didnt enter the correct temperature value")
}

// Question 11
var num1 = +prompt("ENter First number : ")
var num2 = +prompt("Enter second number : ")
var operation = prompt("Enter the operation you want to caculate : ")
if (operation === "+") {
    alert("Result: " + (num1 + num2));
}
if (operation === "-") {
    alert("Result: " + (num1 - num2));
}
if (operation === "*") {
    alert("Result: " + (num1 * num2));
}
if (operation === "/") {
    alert("Result: " + (num1 / num2));
}