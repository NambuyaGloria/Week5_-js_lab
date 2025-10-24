
// Display a message in the console
console.log("Welcome to Week 5 JavaScript Lab!");
// Change HTML content when the button is clicked
function changeText() {
  document.getElementById("demo").innerHTML = "Hello from JavaScript!";
}

let name = "Jordan";
const age = 25;
var isStudent = true;
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

let a = 10;
let b = 5;
let sum = a + b;
console.log("Sum: " + sum);
let greeting = "Hello " + name + ", welcome to JavaScript!";
console.log(greeting);

let score = 85;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 70) {
  console.log("Grade: B");
} else {
  console.log("Grade: C");
}

for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}
let j = 0;
while (j < 3) {
  console.log("While Loop iteration: " + j);
  j++;
}

function greetUser(username) {
  return "Hello, " + username + "!";
}
let message = greetUser("Gloria");
console.log(message);

let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[0]);
fruits.push("Orange");
console.log(fruits);
let student = {
  name: "Gloria",
  age: 20,
  course: "DIT"
};
console.log(student.name + " is studying " + student.course);

function changeColor() {
  let text = document.getElementById("colorText");
  text.style.color = "blue";
  text.style.fontWeight = "bold";
}

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let total = num1 + num2;
alert("The sum is: " + total);

function sayHello() {
  let name = document.getElementById("userInput").value;
  document.getElementById("greetingMsg").innerHTML = "Hello, " + name + "!";
}