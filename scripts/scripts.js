// 1) Link this script file to the HTML file. Confirm it is linked by console.log-ing something.

// PART 1: SYNTAX PRACTICE
// PART 1.A: TERNARY OPERATOR
console.log(`PART 1.A: TERNARY OPERATOR`);

// Directions: Use the variables below for the ternary operator questions that follow.
let varA = 5.5;
let varC = 8;
let varM = true;
let varP = "program";
let varX = 1;

// Directions: Use a ternary operator for each of the following questions:

// Example: Does varA equal 5? If it does, console.log("yes"). If it does not exist, console.log("no")
varA == 5 ? console.log("yes") : console.log("no");

// 1) Does varC equal 8? If it does, console.log("yes"). If it does not exist, console.log("no")
varC == 8 ? console.log("yes") : console.log("no");
yes
// 2) Is varM truthy? If it is, console.log("yes"). If it is not, console.log("no")
varM == true ? console.log("yes") : console.log("no");
yes
// 3) Is varP a string? If it is, console.log(`It's a string.`). If it is not, console.log(`It's not a string.`)
varP === `string` ? console.log(`It's a string.`) : console.log(`0 or negative.`);
// 0 or negative is the answer

// 4) Is varX greater than 0? If it is, console.log(`positive`). If it is not, console.log(`0 or negative`)
varX > 0 ? console.log(`positive`) : console.log(`0 or negative`);
positive

// PART 1.B: SWITCH STATEMENTS
console.log(`PART 1.B: SWITCH STATEMENTS`);

// Write switch statements for the following 2 scenarios.

// 5) Create a variable called dayNum and set it equal to a whole number 0-6.
// Write a switch statement to console.log the messages provided below depending on what dayNum is.
// Test out all possible conditions by changing the dayNum variable and refreshing your browser with the console open.

let dayNum = 3;

switch (dayNum) {
  case 0:
    console.log("Happy Sunday!");
    break;
  case 1:
    console.log("Happy Monday!");
    break;
  case 2:
    console.log("Happy Tuesday!");
    break;
  case 3:
    console.log("Happy Wednesday!");
    break;
  case 4:
    console.log("Happy Thursday!");
    break;
  case 5:
    console.log("Happy Friday!");
    break;
  case 6:
    console.log("Happy Saturday!");
    break;
  default:
    console.log("Not a valid day of the week.");
}   

// What to print:
// 0 prints `Happy Sunday!`
// 1 prints `Happy Monday!`
// 2 prints `Happy Tuesday!`
// 3 prints `Happy Wednesday!`
// 4 prints `Happy Thursday!`
// 5 prints `Happy Friday!`
// 6 prints `Happy Saturday!`
// anything else prints `Not a valid day of the week.`

// 6) Create a variable called month and set it equal to a month in the year ("January", "February", "March", etc.).
// Write a switch statement to console.log the messages provided below depending on what month is.
// Test out all possible conditions by changing the month variable and refreshing your browswer with the console open.

// What to print:
// if month = "January", "March", "May", "July", "August", "October", or "December" print: `${month} has 31 days.`
// if month = "April", "June", "September", or "November" print: `${month} has 30 days.`
// if month = "February" print `${month} has 28 or 29 days.`
// if the month doesn't match any of those, print `${month} is not a valid month. Reset the variable and try again.`
let month= "February";
switch (month) {
    case "January":
    case "March":
    case "May":
    case "July":
    case " August":
    case "October":
    case "December":
    console.log(`${month} has 31 days.`);
   break;
case "April":
  case "June":
  case "September":
  case "November":
    console.log(`${month} has 30 days.`);
    break;
  case "February":
    console.log(`${month} has 28 or 29 days.`);
    break;
  default:
    console.log(`${month} is not a valid month. Reset the variable and try again.`);
    
}
// PART 2: ROCK, PAPER, SCISSORS APP
console.log(`PART 2: ROCK, PAPER, SCISSORS APP`);

/*
Directions: 
rock paper scissors is little hand game. if you are not familiar with it: https://en.wikipedia.org/wiki/Rock_paper_scissors as a reminder:
rock beats scissors, scissors beats paper, paper beats rock

Create your own rock paper scissors game. you can gather the user input however you want. 
Spit the result of the game to the web page.

The point of the exercise is to use:
- if-else statement
- switch statement
- logical operator
- comparison operator
*/
