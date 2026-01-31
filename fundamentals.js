console.log("\n--- Step 8: JSON ---");
const obj = { id: 1, name: "Nigel" };
const str = JSON.stringify(obj); 

const back = JSON.parse(str);    
console.log("Parsed object:", back);


console.log("\n--- Step 7: Async ---");
async function fetchData() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await res.json();
    console.log("Fetched data:", data);
  } catch (err) {
    console.error("Error fetching:", err);
  }
}
fetchData();


console.log("\n--- Step 6: ES6 Features ---");

const personName = "Nigel";
const personAge = 22;
console.log(`My name is ${personName} and I am ${personAge} years old.`);


const user = { name: "Nigel", age: 22};
const { name, age } = user;
console.log("Destructured:", name, age);


const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log("Spread array:", arr2);


console.log("\n--- Step 5: Control Flow ---");
if (personAge >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

for (let i = 0; i < 3; i++) {
  console.log("Loop i =", i);
}

["apple", "banana"].forEach(fruit => console.log("Fruit:", fruit));


console.log("\n--- Step 4: Functions ---");
function greet(name) {
  return "Hello, " + name;
}
console.log(greet("Nigel"));

const greetArrow = (name) => `Hi, ${name}!`;
console.log(greetArrow("Nigel"));


console.log("\n--- Step 3: Operators ---");
let x = 10, y = 5;
console.log("x + y =", x + y);
console.log("x > y ?", x > y);
console.log("Logical AND:", x > 0 && y > 0);


console.log("\n--- Step 2: Data Types ---");
const isStudent = true;    // Boolean
const score = 95;          // Number
const hobbies = ["coding", "gaming"]; // Array
const profile = { name: "Nigel", age: 22}; // Object
console.log("Boolean:", isStudent, "Number:", score);
console.log("Array:", hobbies);
console.log("Object:", profile);


console.log("\n--- Step 1: Variables ---");
let dynamicValue = 100;          // can change
const fixedValue = "Constant";   // cannot change
console.log("Dynamic:", dynamicValue, "Fixed:", fixedValue);
dynamicValue = 200;
console.log("Updated Dynamic:", dynamicValue);
