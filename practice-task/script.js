// function add (a, b) {
//     return a + b;
// }
// console.log(add(2, 3));

// const add = (a, b) => a + b;
// console.log(add(2, 3));

// ----------------------------------------------

// function greet(name) {
//     return `Hello, ${name}!`;
// }
// console.log(greet("Alice"));

// const greet = (name) => {
//     return `(Hello, ${name})`;
// }
// console.log(greet("Alice"));

// ---------------------------------------------

// function multiply(x) {
//   return x * x;
// }
// console.log(multiply(2));

// const multiply = x => x * x;
// console.log(multiply(2));

// ---------------------------------------------

// function log(message) {
//   console.log(message);
// }
// log("This is a log message.");

// const message = message => console.log(message);
// message("This is a log message.");

// ---------------------------------------------

// function isEvenNumber(num) {
//     return num % 2 === 0;
// }
// console.log(isEvenNumber(4));

// const isEvenNumber = (num) => num % 2 === 0;
// console.log(isEvenNumber(4));

// ---------------------------------------------

// function getFullName(first, last) {
//   return first + " " + last;
// }
// console.log(getFullName("John", "Doe"));

// const getFullName = (first, last) => `${first} ${last}`;
// console.log(getFullName("John", "Doe"));

// ---------------------------------------------

// function delayFunction (calback) {
//     setTimeout(calback, 1000);
// }

// const delayFunction = (calback) => setTimeout(useCallback, 1000);

// ----------------------------------------------

// function filter(arr, cb) {
//     return arr.filter(cb);
// }

// const filter = (arr, cb) => arr.filter(cb);

// ----------------------------------------------

// function createObjectKey (key, value) {
//     const obj= {};
//     obj[key]= value;
//     return obj;
// }

// const createObjectKey= (key, value) => ({ [key]: value});

// ----------------------------------------------

// function noop() {}

// const noop = () => {};

// ----------------------------------------------
// ----------------------------------------------

// 10 examples using Strng Literals

// const name = "MCB";
// const age = 24;
// const city = "Bengauru";

// console.log(`Hello, ${name}!`);
// console.log(`You are ${age} years old`);
// console.log(`Welcome to ${city.toUpperCase()}`);
// console.log(`Your score: ${90 + 10}%`);
// console.log(`Multi-line:
//     Line 1
//     Line 2`);
// console.log(`Price: $${(100 * 1.1).toFixed(2)}`);
// console.log(`User: ${name} (${age >= 18 ? "Adult" : "Minor"})`);
// console.log(`Today's Date: ${new Date().toLocaleDateString()}`);
// console.log(`Math: ${2 + 5 * 3}`);
// console.log(`Greeting: ${age > 20 ? "Welcome!" : "Hello!"}`);

// ----------------------------------------------
// ----------------------------------------------

// 3. Create a dynamic greeting system:
// - Enter name → Output greeting
// - Time-based message: Good Morning/Afternoon/Evening

// const name = prompt("Enter your name to get a personalized greeting 😊");

// const getGreeting = (name) => {
//   const hours = new Date().getHours();
//   if (hours < 12) {
//     return `Good Morning ${name}`;
//   } else if (hours < 18) {
//     return `Good Afternoon ${name}`;
//   } else {
//     return `Good Evening ${name}`;
//   }
// };

// if (name) {
//   alert(getGreeting(name));
// } else {
//   alert("Hello! Please provide your name next time 😊");
// }



// ----------------------------------------------
// ----------------------------------------------



