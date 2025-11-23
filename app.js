
// Answer1
var number1 = 3;
var number2 = 5;
var sum = number1 + number2;

console.log("The Sum of 3 and 5 is " + sum);

// Answer2
var number1 = 5;
var number2 = 3;
var Subtraction = number1 - number2;

console.log("The Subtraction of 5 and 3 is " + Subtraction);

// =========
var number1 = 5;
var number2 = 3;
var Product = number1 * number2;

console.log("The Product of 3 and 5 is " + Product);

// ========
var number1 = 10;
var number2 = 5;
var Division = number1 / number2;

console.log("The Division of 10 and 5 is " + Division);

// ===========
var number1 = 100;
var number2 = 5;
var Modulus = number1 % number2;

console.log("The Modulus of 100 and 5 is " + Modulus);

// Answer3  
// a. Declare a variable
var number;

// b. Show the value of variable
console.log("Value after variable declaration is: " + number);

// c. Assigning a value to variable
number = 5;

// d. Show the Initial value in console
console.log("Initial value: " + number);

// e. Increment the value
number++;

// f. Show value after increment
console.log("Value after increment is: " + number);

// g. Add 7 to the variable
number += 7;

// h. Show value after addition
console.log("Value after addition is: " + number);

// i. Decrement the value
number--;

// j. Show value after decrement
console.log("Value after decrement is: " + number);

// k. Show remainder after dividing the variable’s value by 3
var remainder = number % 3;

// l. Show Output of remainder
console.log("The remainder is: " + remainder);

// Answer4
// Cost of one movie ticket is 600 PKR
var ticketPrice = 600;

// Calculate the cost of buying 5 tickets
var numberOfTickets = 5;
var totalCost = ticketPrice * numberOfTickets;

// show result in console
console.log("Cost of one Movie Ticket is: " + ticketPrice + "PKR");
console.log("The Cost of Buying 5 Tickets is: " + totalCost + "PKR");

// Answer5

// var table = +prompt("Enter a Number to show its Table:");

// if (table) {
//     console.log("Multiplication Table of " + table);
//     console.log("---------------------------");

//     if (true) console.log(table +  "x  1 = "  + (table * 1));

//     if (true) console.log(table +  "x  2 = "  + (table * 2));

//     if (true) console.log(table +  "x  3 = "  + (table * 3));

//     if (true) console.log(table +  "x  4 = "  + (table * 4));

//     if (true) console.log(table +  "x  5 = "  + (table * 5));

//     if (true) console.log(table +  "x  6 = "  + (table * 6));

//     if (true) console.log(table +  "x  7 = "  + (table * 7));

//     if (true) console.log(table +  "x  8 = "  + (table * 8));

//     if (true) console.log(table +  "x  9 = "  + (table * 9));

//     if (true) console.log(table +  "x  10 = "  + (table * 10));
// }

// if (!table){
//     alert("Please Enter a valid Number!");
// }

// Answer6

// var celsius = +prompt("Enter temperature in Celsius");

// // convert celsius to fahrenheit 
// if (celsius) {
//     var fahrenheit = (celsius * 9 / 5) + 32;
//     console.log(celsius + "°C is = " + fahrenheit + "°F");
// }

// // Invalid celsius value
// if (!celsius) {
//     alert("Invalid Celsius input! Please enter a number.");
//     console.log("Invalid Celsius input! Please enter a number.");
// }

// // fahrenheit to celsius converter
// var fahrenheitInput = +prompt("Enter temperature in Fahrenheit");

// if (celsius) {
//     var celsiusConverter = (fahrenheitInput * 9 / 5) + 32;
//     console.log(fahrenheitInput + "°C is = " + celsiusConverter + "°F");
// }

// Answer7

// var priceItem1 = 650;

// var priceItem2 = 100;

// // Order Quantity of item1
// var quantityItem1 = +prompt("Enter the quantity of item 1:");

// // Order Quantity of item2
// var quantityItem2 = +prompt("Enter the quantity of item 2:");

// // Shipping charges
// var shippingCharges = 150;

// // Check if all prompts is filled if not so it will not work
// if (quantityItem1 && quantityItem2) {
//     // Total bill
//     var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;

//     // Show Proper bill in console
//     console.log("----------- Shopping Cart Receipt -----------");
//     console.log("Price of item 1: " + priceItem1 + " PKR");
//     console.log("item 1 Ordered: " + quantityItem1);
//     console.log("Price of item 2: " + priceItem2 + " PKR");
//     console.log("item 2 Ordered: " + quantityItem2);
//     console.log("Shipping charges: " + shippingCharges + " PKR");
//     console.log("---------------------------------------------");
//     console.log("Total cost of your order is: " + totalCost + " PKR");
//     console.log("---------------------------------------------");
// }

// // If the input is invalid
// if (!quantityItem1) alert("Invalid quantity for item 1!");
// if (!quantityItem2) alert("Invalid quantity for item 2!");
console.log("==================================");

// Answer8

// Get Obtain Marks from user
// var totalMarks = 1100;
// var obtainedMarks = +prompt("Enter obtained marks from 1100:");

// // Calculate percentage
// var percentage = (obtainedMarks / totalMarks) * 100;

// // Grading System
// var grade;

// if (percentage >= 80) {
//   grade = "A+";
// } else if (percentage >= 70) {
//   grade = "A";
// } else if (percentage >= 60) {
//   grade = "B";
// } else if (percentage >= 50) {
//   grade = "C";
// } else if (percentage >= 40) {
//   grade = "D";
// } else {
//   grade = "Fail";
// }

// // Show result in alert box
// alert(
//   "Total Marks: " + totalMarks +
//   "\nObtained Marks: " + obtainedMarks +
//   "\nPercentage: " + percentage + "%" +
//   "\nGrade: " + grade
// );

// // Show result in browser console
// console.log("Total Marks: " + totalMarks);
// console.log("Obtained Marks: " + obtainedMarks);
// console.log("Percentage: " + percentage + "%");
// console.log("Grade: " + grade);

// Answer9

// Exchange Rates

// var usdToPkr = 104.80;
// var riyalToPkr = 28;

// // user input
// var usd = +prompt("Enter amount in US Dollars:");
// var riyal = +prompt("Enter amount in Saudi Riyals:");

// var totalPkr = (usd * usdToPkr) + (riyal * riyalToPkr);

// // display total in alert
// alert("Total Currency in Pakistani Rupees: " + totalPkr)


// // display in console
// console.log("You entered " + usd + " USD and " + riyal + " Riyals.");
// console.log("Total in PKR: " + totalPkr);

// Answer10

// // user input
// var number = +prompt("Enter a number:");

// // performing calculations
// var result = ((number + 5) * 10) / 2;

// // display result in alert
// alert("Original number: " + number +
//   "\nAfter performing ((number + 5) * 10) / 2" +
//   "\nResult: " + result);

// // Show result in console
// console.log("Original Number: " + number);
// console.log("Final Result: " + result);

// // Answer11

//   // current year
//   var currentYear = prompt("Enter the current year:");

//   // birth year
//   var birthYear = prompt("Enter your birth year:");

//   // possible ages
//   var age1 = currentYear - birthYear;
//   var age2 = age1 - 1;

//   // display result in alert
//   alert("They are either " + age2 + " or " + age1 + " years old.");

//   // display result in console
//   console.log("Current Year: " + currentYear);
//   console.log("Birth Year: " + birthYear);
//   console.log("They are either " + age2 + " or " + age1 + " years old.");

// Answer12

// // a. Store a radius into a variable
// var radius = prompt("Enter the radius of the circle:");

// // Constant value of π (pi)
// var pi = 3.142;

// // b. Calculate circumference and area (using arithmetic)
// var circumference = 2 * pi * radius;
// var area = pi * radius * radius;

// // display results in alert
// alert("The circumference is " + circumference +
//   "\nThe area is " + area);

// // display results in console
// console.log("Radius of circle: " + radius);
// console.log("The circumference is " + circumference);
// console.log("The area is " + area);

// Answer13

// a. Store your favorite snack into a variable
var snack = prompt("Enter your favorite snack:");

// b. Store your current age into a variable
var currentAge = prompt("Enter your current age:");

// c. Store a maximum age into a variable
var maxAge = prompt("Enter your expected maximum age:");

// d. Store estimated amount per day
var perDay = prompt("How many " + snack + " do you eat per day?");

// e. Calculate total needed for the rest of life
var totalNeeded = (maxAge - currentAge) * 365 * perDay;

// Show result in alert
alert("You will need " + totalNeeded + " " + snack +
  " to last you until the ripe old age of " + maxAge + ".");

// Show result in browser console
console.log("Favorite snack: " + snack);
console.log("Current age: " + currentAge);
console.log("Estimated maximum age: " + maxAge);
console.log("Amount per day: " + perDay);
console.log("You will need " + totalNeeded + " " + snack +
  " to last you until the ripe old age of " + maxAge + ".");
