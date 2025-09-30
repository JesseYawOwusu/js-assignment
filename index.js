const prompt = require("prompt-sync")();

// Utility function for safe numeric input
function getNumberInput(message) {
  let value;
  do {
    value = parseFloat(prompt(message));
    if (isNaN(value)) {
      console.log("Please enter a valid number.");
    }
  } while (isNaN(value));
  return value;
}

// 1. Lemonade Stand Profit
function lemonadeProfit() {
  const cupsSold = getNumberInput("1. How many cups of lemonade sold? ");
  const costPerCup = 0.5;
  const pricePerCup = 1.5;
  const profit = cupsSold * (pricePerCup - costPerCup);
  console.log(`Profit: $${profit.toFixed(2)}\n`);
}

// 2. Birthday Age Calculator
function ageInFuture() {
  const birthYear = getNumberInput("2. Enter your birth year: ");
  const futureYear = getNumberInput("Enter a future year: ");
  const age = futureYear - birthYear;
  if (age < 0) console.log("Future year cannot be before birth year.\n");
  else console.log(`You will be ${age} years old in ${futureYear}.\n`);
}

// 3. Odd or Even
function oddOrEven() {
  const num = getNumberInput("3. Enter a number: ");
  console.log(num % 2 === 0 ? "Even\n" : "Odd\n");
}

// 4. Pizza Party Split
function pizzaSplit() {
  const pizzas = getNumberInput("4. How many pizzas? ");
  const people = getNumberInput("How many people? ");
  const slices = pizzas * 8;
  const eachGets = Math.floor(slices / people);
  const left = slices % people;
  console.log(`Each person gets ${eachGets} slices, left over: ${left}\n`);
}

// 5. Book Reading Tracker
function bookTracker() {
  const pages = getNumberInput("5. Total pages in the book? ");
  const perDay = getNumberInput("Pages read per day? ");
  const days = Math.ceil(pages / perDay);
  console.log(`Days to finish: ${days}\n`);
}

// 6. Simple Grading System
function gradeSystem() {
  const score = getNumberInput("6. Enter your test score (0-100): ");
  let grade;
  if (score >= 90) grade = "A";
  else if (score >= 80) grade = "B";
  else if (score >= 70) grade = "C";
  else if (score >= 60) grade = "D";
  else grade = "F";
  console.log(`Grade: ${grade}\n`);
}

// 7. Temperature Converter
function tempConverter() {
  const c = getNumberInput("7. Temperature in Celsius? ");
  const f = (c * 9) / 5 + 32;
  console.log(`${c}°C = ${f.toFixed(1)}°F\n`);
}

// 8. Bus Ticket Discount
function busTicket() {
  const age = getNumberInput("8. Your age? ");
  if (age < 12 || age > 65) console.log("Discounted ticket\n");
  else console.log("Full price\n");
}

// 9. Number Guessing Feedback
function guessingGame() {
  const secret = 7;
  const guess = getNumberInput("9. Guess the secret number (1-10): ");
  if (guess < secret) console.log("Too low\n");
  else if (guess > secret) console.log("Too high\n");
  else console.log("Correct!\n");
}

// 10. Multiplication Table
function multiplicationTable() {
  const n = getNumberInput("10. Number for multiplication table: ");
  console.log(`Multiplication Table for ${n}`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
  console.log("");
}

// 11. Weekly Allowance Tracker
function allowanceTracker() {
  const allowance = getNumberInput("11. Weekly allowance? ");
  const weeks = getNumberInput("How many weeks? ");
  const total = allowance * weeks;
  console.log(`Total saved: $${total}\n`);
}

// 12. Speeding Fine Calculator
function speedingFine() {
  const limit = getNumberInput("12. Speed limit? ");
  const speed = getNumberInput("Your speed? ");
  if (speed > limit) console.log(`Fine: $${(speed - limit) * 5}\n`);
  else console.log("No fine\n");
}

// 13. Paint Calculator
function paintCalculator() {
  const width = getNumberInput("13. Wall width? ");
  const height = getNumberInput("Wall height? ");
  const area = width * height;
  const cans = Math.ceil(area / 50);
  console.log(`Cans needed: ${cans}\n`);
}

// 14. Tip Calculator
function tipCalculator() {
  const bill = getNumberInput("14. Total bill? ");
  const tip = getNumberInput("Tip percent? ");
  const ppl = getNumberInput("Number of people? ");
  const totalTip = bill * (tip / 100);
  const perPerson = (bill + totalTip) / ppl;
  console.log(`Each person pays: $${perPerson.toFixed(2)}\n`);
}

// 15. Leap Year Checker
function leapYearChecker() {
  const year = getNumberInput("15. Enter year: ");
  if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0))
    console.log("Leap year\n");
  else console.log("Not leap year\n");
}

// 16. Movie Time Calculator
function movieTime() {
  const movies = getNumberInput("16. Number of movies? ");
  const length = getNumberInput("Length of each movie (minutes)? ");
  const totalTime = movies * length;
  const hours = Math.floor(totalTime / 60);
  const minutes = totalTime % 60;
  console.log(`Total time: ${hours}h ${minutes}m\n`);
}

// 17. Grocery Bill Calculator
function groceryBill() {
  const p1 = getNumberInput("17. Price of item 1? ");
  const p2 = getNumberInput("Price of item 2? ");
  const p3 = getNumberInput("Price of item 3? ");
  const total = p1 + p2 + p3;
  console.log(`Total bill: $${total}\n`);
}

// 18. Password Checker
function passwordChecker() {
  const pass = prompt("18. Enter password: ");
  if (pass === "lemon123") console.log("Access granted\n");
  else console.log("Access denied\n");
}

// 19. Coin Counter
function coinCounter() {
  const pennies = getNumberInput("19. Pennies? ");
  const nickels = getNumberInput("Nickels? ");
  const dimes = getNumberInput("Dimes? ");
  const quarters = getNumberInput("Quarters? ");
  const total = pennies * 0.01 + nickels * 0.05 + dimes * 0.1 + quarters * 0.25;
  console.log(`Total money: $${total.toFixed(2)}\n`);
}

// 20. Height Converter
function heightConverter() {
  const ft = getNumberInput("20. Feet? ");
  const inch = getNumberInput("Inches? ");
  const cm = (ft * 12 + inch) * 2.54;
  console.log(`Height in cm: ${cm.toFixed(2)}\n`);
}

// 21. Classroom Desk Planner
function deskPlanner() {
  const students = getNumberInput("21. Number of students? ");
  const desksPerRow = getNumberInput("Desks per row? ");
  const fullRows = Math.floor(students / desksPerRow);
  const remainder = students % desksPerRow;
  console.log(`Full rows: ${fullRows}, Partially filled row: ${remainder}\n`);
}

// 22. Dog Age Calculator
function dogAgeCalculator() {
  const dogYears = getNumberInput("22. Dog age in human years? ");
  console.log(`Dog age: ${dogYears * 7} years\n`);
}

// 23. Simple Interest Calculator
function simpleInterestCalculator() {
  const principal = getNumberInput("23. Principal? ");
  const rate = getNumberInput("Rate %? ");
  const time = getNumberInput("Time in years? ");
  const interest = (principal * rate * time) / 100;
  console.log(`Interest: $${interest.toFixed(2)}\n`);
}

// Run all functions in order
function runAll() {
  lemonadeProfit();
  ageInFuture();
  oddOrEven();
  pizzaSplit();
  bookTracker();
  gradeSystem();
  tempConverter();
  busTicket();
  guessingGame();
  multiplicationTable();
  allowanceTracker();
  speedingFine();
  paintCalculator();
  tipCalculator();
  leapYearChecker();
  movieTime();
  groceryBill();
  passwordChecker();
  coinCounter();
  heightConverter();
  deskPlanner();
  dogAgeCalculator();
  simpleInterestCalculator();
}

runAll();
