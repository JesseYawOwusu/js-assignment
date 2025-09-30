//Ready for review


const prompt = require('prompt-sync')();

// 1 Lemonade Stand Profit
let cupsSold = prompt("How many cups sold? ");
let costPerCup = 0.5;
let pricePerCup = 1.5;
let profit = cupsSold*pricePerCup - cupsSold*costPerCup;
console.log("Profit is: " + profit);

// 2 Birthday Age Calculator
let birthYear = prompt("Your birth year? ");
let futureYear = prompt("Future year? ");
let ageInFuture = futureYear - birthYear;
console.log("You will be " + ageInFuture + " years old.");

// 3 Odd or Even Game
let num = prompt("Enter a number: ");
if(num % 2 == 0){
    console.log("Even");
}else{
    console.log("Odd");
}

// 4 Pizza Party Split
let pizzas = prompt("How many pizzas? ");
let people = prompt("How many people? ");
let slices = pizzas*8;
let eachGets = Math.floor(slices/people);
let left = slices % people;
console.log("Each person gets " + eachGets + " slices, left " + left);

// 5 Book Reading Tracker
let pages = prompt("Total pages? ");
let perDay = prompt("Pages per day? ");
let days = Math.ceil(pages/perDay);
console.log("Days to finish: " + days);

// 6 Simple Grading System
let score = prompt("Enter score: ");
if(score >= 90){
    console.log("A");
}else if(score >=80){
    console.log("B");
}else if(score >=70){
    console.log("C");
}else if(score >=60){
    console.log("D");
}else{
    console.log("F");
}

// 7 Temperature Converter
let c = prompt("Temp in Celsius? ");
let f = (c*9/5)+32;
console.log("Fahrenheit: "+f);

// 8 Bus Ticket Discount
let userAge = prompt("Your age? ");
if(userAge < 12 || userAge > 65){
    console.log("Discounted ticket");
}else{
    console.log("Full price");
}

// 9 Number Guessing Feedback
let secret = 7;
let guess = prompt("Guess number: ");
if(guess < secret){
    console.log("Too low");
}else if(guess > secret){
    console.log("Too high");
}else{
    console.log("Correct!");
}

// 10 Simple Multiplication Table
let n = prompt("Number? ");
for(let i=1;i<=10;i++){
    console.log(n + " x " + i + " = " + n*i);
}

// 11 Weekly Allowance Tracker
let allowance = prompt("Weekly allowance? ");
let weeks = prompt("How many weeks? ");
let total = allowance*weeks;
console.log("Total saved: " + total);

// 12 Speeding Fine Calculator
let limit = prompt("Speed limit? ");
let speed = prompt("Your speed? ");
if(speed > limit){
    console.log("Fine: $" + ((speed-limit)*5));
}else{
    console.log("No fine");
}

// 13 Paint Calculator
let w = prompt("Wall width? ");
let h = prompt("Wall height? ");
let area = w*h;
let cans = Math.ceil(area/50);
console.log("Cans needed: " + cans);

// 14 Tip Calculator
let bill = prompt("Total bill? ");
let tip = prompt("Tip percent? ");
let ppl = prompt("Number of people? ");
let totalTip = bill*(tip/100);
let perPerson = (bill+totalTip)/ppl;
console.log("Each person pays: "+perPerson);

// 15 Leap Year Checker
let year = prompt("Enter year: ");
if(year%4==0){
    if(year%100!=0 || year%400==0){
        console.log("Leap year");
    }else{
        console.log("Not leap year");
    }
}else{
    console.log("Not leap year");
}

// 16 Movie Time Calculator
let movies = prompt("Number of movies? ");
let length = prompt("Length each movie in minutes? ");
let totalTime = movies*length;
let hours = Math.floor(totalTime/60);
let minutes = totalTime % 60;
console.log("Total time: " + hours + "h " + minutes + "m");

// 17 Grocery Bill Calculator
let p1 = prompt("Price 1? ");
let p2 = prompt("Price 2? ");
let p3 = prompt("Price 3? ");
let totalBill = parseFloat(p1)+parseFloat(p2)+parseFloat(p3);
console.log("Total: "+totalBill);

// 18 Password Checker
let pass = prompt("Enter password: ");
if(pass=="lemon123"){
    console.log("Access granted");
}else{
    console.log("Access denied");
}

// 19 Coin Counter
let pennies = prompt("Pennies? ");
let nickels = prompt("Nickels? ");
let dimes = prompt("Dimes? ");
let quarters = prompt("Quarters? ");
let totalMoney = pennies*0.01 + nickels*0.05 + dimes*0.1 + quarters*0.25;
console.log("Total $: " + totalMoney);

// 20 Height Converter
let ft = prompt("Feet? ");
let inch = prompt("Inches? ");
let cm = (ft*12 + parseFloat(inch))*2.54;
console.log("Height in cm: " + cm);

// 21 Classroom Desk Planner
let students = prompt("Number of students? ");
let desksPerRow = prompt("Desks per row? ");
let fullRows = Math.floor(students/desksPerRow);
let remainder = students % desksPerRow;
console.log("Full rows: " + fullRows + ", partially filled: " + remainder);

// 22 Dog Age Calculator
let dog = prompt("Dog age in human years? ");
let dogYears = dog*7;
console.log("Dog age: " + dogYears);

// 23 Simple Interest Calculator
let principal = prompt("Principal? ");
let rate = prompt("Rate %? ");
let time = prompt("Time years? ");
let interest = (principal*rate*time)/100;
console.log("Interest: " + interest);
