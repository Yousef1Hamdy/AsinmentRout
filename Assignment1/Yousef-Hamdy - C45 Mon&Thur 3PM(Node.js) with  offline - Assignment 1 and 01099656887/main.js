"use strict";
// part 1
// 1-convert the string to number
let strConvert = "123";
let numConvert = Number(strConvert);
let numConvertAdd7 = numConvert + 7; // Using unary plus operator
console.log({ numConvertAdd7 }); // Output: 130

// 2-Check if the given variable is falsy and return
let falsyVar = 0 || null || undefined || "" || NaN || false;
if (!falsyVar) console.log("Invalid");

// 3-Use for loop to print all numbers between 1 and 10, skipping even numbers
let num1To10 = "";
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  num1To10 = num1To10 + `${i},`;
  console.log(i);
}
console.log({ num1To10: num1To10.slice(0, -1) }); //output: "1,3,5,7,9"

// 4-Create an array of numbers and return only the even numbers using filter method.
let numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = numbersArray.filter((num) => num % 2 === 0);
console.log({ evenNumbers }); // Output: [2, 4, 6, 8, 10]

// 5-Use the spread operator to merge two arrays, then return the merged array.
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let mergedArray = [...array1, ...array2];
console.log({ mergedArray }); // Output: [1, 2, 3, 4, 5, 6]

// 6-Use a switch statement to return the day of the week given a number (1-7).

let dayNumber = 3;

switch (dayNumber) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day number");
    break;
}

// 7-Create an array of strings and return their lengths using map method.
let stringArray = ["a", "ab", "abc"];

let stringArrayLength = stringArray.map((str) => str.length);
console.log({ stringArrayLength });

// Output: [1, 2, 3]

// 8-Write a function that checks if a number is divisible by 3 and 5.

function isDivisibleBy3And5(num) {
  if (num % 3 === 0 && num % 5 === 0) console.log("Divisible by both");
}

isDivisibleBy3And5(15);
isDivisibleBy3And5(10);

// 9- Write a function using arrow syntax to return the square of a number

const squareNumber = (num) => num * num;

console.log(squareNumber(5)); // Output: 25

// 10-Write a function that destructing an object to extract values and returns a formatted string.
function formatPersonInfo(person = {}) {
  const { name, age } = person;
  return `${name} is ${age} years old.`;
}
const personObj = { name: "Yousef", age: 21 };
console.log(formatPersonInfo(personObj));

// 11-Write a function that accepts multiple parameters (two or more) and returns their sum.

function sumMultiple(...argument) {
  console.log(argument);
  let sum = argument.reduce((acc, curr) => acc + curr, 0);
  return sum;
}

sumMultiple(1, 2, 3, 4, 5); // Output: 15

// 12-Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

delayedSuccess().then((message) => console.log(message));

// 13-Write a function to find the largest number in an array.
function findLargestNumber(arr = []) {
  let largest = Math.max(...arr);
  return largest;
}
console.log(findLargestNumber([1, 3, 7, 2, 4])); // Output: 7

// 14- Write a function that takes an object and returns an array containing only its keys.
function getObjectKeys(obj = {}) {
  return Object.keys(obj);
}
console.log(getObjectKeys({ name: "John", age: 30 })); // Output: ['name', 'age']

// 15-Write a function that splits a string into an array of words based on spaces.
function splitStringToWords(str = "") {
  return str.split(" ");
}
console.log(splitStringToWords("The quick brown fox")); // Output: ['The', 'quick', 'brown', 'fox']

// part 2
// 1. What is the difference between forEach and for...of? When would you use each?

// 1- forEach is hirer-order function we use it with arrays only,
// بتعدي علي كلعناصر array  بس من غير ما تقدر توقفها او تستخدم معاها async await
// مبتدعمش break and continue
// بستخدمها في backend لما بحتاج ابعت request لكل عنصر في array من غير ما استني رد

// ex-
let arr = [1, 2, 3];
arr.forEach((num) => {
  console.log({ num, date: new Date() });
  //break; // مش هتشتغل
});

// 2-for of
// بتقدر تستخدمها مع اي iterable object زي arrays, strings, maps, sets
// بتقدر تستخدم معاها break and continue
// بتقدر تستخدم معاها async await
// بستخدمها في الfrontend لما بحتاج اعمل loop علي عناصر في array و استني رد لكل عنصر

for (let char of "hello") {
  console.log(char);
  break;
}

// 2-What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

// hoisting
// بيحصل في javascript لما بتستخدم var or function declaration بيحرك او يرفع التعريف بتاعهم لاول scope بتاعهم
// فممكن تستخدمهم قبل ما تعرفهم في الكود

// ex-

console.log(hoistedVar); // Output: undefined
var hoistedVar = 5;

hoistedFunction(); // Output: "This function is hoisted"
function hoistedFunction() {
  console.log("This function is hoisted");
}

// temporal dead zone (TDZ)
// بيحصل في javascript لما بتستخدم let or const
// مش ممكن تستخدمهم قبل ما تعرفهم في الكود
// لو حاولت تستخدمهم قبل التعريف هيطلعلك ReferenceError

// console.log(tdzVar);
// let tdzVar = 10;
// ReferenceError: Cannot access 'tdzVar' before initialization

// 3-What are the main differences between == and ===?
// == ( equal)
// بيقارن القيم فقط ملهاش دعوه  ب type
// ممكن يرجع true لو القيم مختلفة في type بس بتتساوي  بعض  في value

// ex-
let a = 5;
let b = "5";
console.log(a == b); // Output: true

// === (equality)
// بيقارن القيم و ال type مع بعض
// بيرجع true لو القيم و ال type بتاعتهم متساويين

let c = 5;
let d = "5";
console.log(c === d); // Output: false

// 4- Explain how try-catch works and why it is important in async operations.

// try-catch
// بيستخدم في javascript عشان يتعامل مع الاخطاء اللي ممكن تحصل في الكود
// الكود اللي ممكن يحصل فيه خطأ بيتحط جوه بلوك try
// لو حصل خطأ في الكود جوه بلوك try التنفيذ بينتقل لبلوك catch
// بلوك catch بيستقبل الخطأ ك object و ممكن نستخدمه عشان نتعامل مع الخطأ
// مهم في  ال async عشان ممكن يحصل فيها اخطاء زي فشل في الشبكة او مشاكل في السيرفر
// ex-
async function fetchData() {
  try {
    let response = await fetch("https://api.example.com/data");
    let data = await response.json();
    console.log(data);
  } catch {
    console.log("Error fetching data:");
  }
}

fetchData();

// 5-What’s the difference between type conversion and coercion? Provide examples of each.
// =========================

// type conversion
// انا بستخدها لما عايز احول نوع بيانات من نوع لاخر  بستخدم دوال التحويل زي Number(), String(), Boolean
// ex-
let strNum = "456";
let convertedNum = Number(strNum);
console.log({ convertedNum }); // Output: 456

// =========================
// type coercion
// بتحصل تلقائيا في javascript لما بتتعامل مع انواع بيانات مختلفة في expreation واحد
// javascript بتحول نوع البيانات تلقائيا عشان تكمل العملية
// ex-1
let coercedResult = 10 + "20"; // number + string
console.log({ coercedResult }); // Output: "1020"
// هيحول العدد 10 ل string عشان يكمل العملية كاني عملت كده  string(10) + "20"
// ex-2
let coercedSubtraction = "30" - 10; // string - number
console.log({ coercedSubtraction }); // Output: 20
// هيحول 30 ل number عشان يكمل العملية كاني عملت كده  Number("30") - 10
