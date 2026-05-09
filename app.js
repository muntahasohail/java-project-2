document.writeln("<b>Question 1</b> <br>");
const studentName = "Muntaha";
const totalSubjects = 5;

// Marks of Subjects
let english = 85;
let math = 90;
let science = 78;
let computer = 88;
let urdu = 80;

//total
const totalMarks = 500;

// Obt Marks
let obtainedMarks = english + math + science + computer + urdu;

// Percentage
let percentage = (obtainedMarks / totalMarks) * 100;

// Grade
let grade;

if (percentage >= 80) {
    grade = "A+";
} 
else if (percentage >= 70) {
    grade = "A";
} 
else if (percentage >= 60) {
    grade = "B";
} 
else if (percentage >= 50) {
    grade = "C";
} 
else {
    grade = "Fail";
}

 /* Output with template literals */
document.write(`
    <h1>Student Mark Sheet</h1>
    <p><b>Student Name:</b> ${studentName}</p>
    <p><b>Total Subjects:</b> ${totalSubjects}</p>
    
    <h3>Subject Marks</h3>
    <p>English: ${english}</p>
    <p>Math: ${math}</p>
    <p>Science: ${science}</p>
    <p>Computer: ${computer}</p>
    <p>Urdu: ${urdu}</p>

    <h3>Result</h3>
    <p><b>Total Marks:</b> ${totalMarks}</p>
    <p><b>Obtained Marks:</b> ${obtainedMarks}</p>
    <p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
    <p><b>Grade:</b> ${grade}</p>
`)
// Question 2
document.writeln("<b>Question 2</b> <br><br>");
function myReduce(arr, callback, initialValue) {
  let accumulator;
  let startIndex;

  // Check if initialValue is provided
  if (initialValue !== undefined) {
    accumulator = initialValue;
    startIndex = 0;
  } else {
    accumulator = arr[0];
    startIndex = 1;
  }

  // Loop through array
  for (let i = startIndex; i < arr.length; i++) {
    accumulator = callback(accumulator, arr[i], i, arr);
  }

  return accumulator;
}

// add
let numbers = [2,3,5,7,11];

let sum = myReduce(numbers, function (total, item) {
  return total + item;
}, 0);

document.writeln("<b>Sum:</b> " + sum + "<br>"); 

// Multiply
let multiply = myReduce(numbers, function (total, item) {
  return total * item;
}, 1);

document.writeln("<b>Multiply:</b> " + multiply+ "<br><br>");

document.writeln("<b>Question 3</b> <br><br>");

function reverseArray(swapArr) {

  for (let i = 0; i < swapArr.length / 2; i++) {

    // Store first value temporarily
    let temp = swapArr[i];

    // Replace first with last
    swapArr[i] = swapArr[swapArr.length - 1 - i];

    // Replace last with temp
    swapArr[swapArr.length - 1 - i] = temp;
  }

  return swapArr;
}

let reverse = [22,33,44,55,66,77,88,99];

document.writeln("<b>Reversed Array:</b> [" + reverseArray(reverse) + "] <br><br>");

document.writeln("<b>Question 4</b> <br><br>");
function mergeArrays(arr1, arr2) {

  let merged = [];

  // Add first array elements
  for (let i = 0; i < arr1.length; i++) {
    merged[merged.length] = arr1[i];
  }

  // Add second array elements
  for (let i = 0; i < arr2.length; i++) {
    merged[merged.length] = arr2[i];
  }

  return merged;
}

let x = ['cat', 'dog', 'rabbit'];
let y = ['hamster', 'parrot', 'fish'];

document.writeln("<b>Merged Array:</b> [" + mergeArrays(x, y) + "] <br><br>");

document.writeln("<b>Question 5</b> <br><br>");

function reverseWords(sentence) {

  // split words in arrays
  let words = sentence.split(" ");

  // Reverse words
  let greet = [];

  for (let i = words.length - 1; i >= 0; i--) {  // loop in backwrds
    greet[greet.length] = words[i];
  }

  // Join words into sentence
  return greet.join(" ");
}

document.writeln("<b>Reversed Words:</b> " + reverseWords("hello world") + "<br><br>");

document.writeln("<b>Question 6</b> <br><br>");
// var hoisting
console.log(a)
var a =12
document.writeln(" Var is hoisted and can be used before declaration but the value is undefined <br><br>")
// let hoisting
let b = 20;
console.log(b);
document.writeln("Let is hoisted but not initialized and can't be used before declration <br><br>")
// const hoisting
const c = 30;
console.log(c);
document.writeln("Const is hoisted it must be initialized immediately and can't be used before declaration <br><br>")
// function hoisting
sayHello();

function sayHello() {
  console.log("Hello!");
}
document.writeln("Function declarations are hoisted and can be called before they are defined <br><br>")

document.writeln("<b>Question 7</b> <br><br>");
function login() {

  if (isValidUser) {
    console.log("Login successful");
  } else {
    console.log("Invalid user");
  }
    var isValidUser = true;

}

login();

document.writeln("<b>Question 8</b> <br><br>");
function welcomeEmail(name) {
  return `
    Subject: Welcome to Our Platform 🎉

    Hi ${name}

    Welcome aboard! We're excited to have you join our platform.

    You can now explore all features and get started right away.

    If you need help, feel free to contact our support team.

    Best regards,  
    Team Support  <br><br>
  `;
}

document.writeln(welcomeEmail("Muntaha <br><br>"));
document.writeln("<b>Question 9</b> <br><br>");
const users = ["Aisha", "Sara", "Junaid", "Zoya"];

for (let i = 0; i < users.length; i++) {
  document.writeln(`Hello ${formatName(users[i])}, welcome! <br>`);
}

function formatName(name) {
  return name.toUpperCase();
}

// reason for performance issues
document.writeln(" <br>Using template literals with function calls inside loops can cause performance issues because the same operations are repeated many times, making the program slower for large data.<br><br>")