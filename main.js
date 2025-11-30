// 1. Convert the string "123" to a number and add 7.

// console.log(Number("123") + 7);

// // --------------------------------------------------------------------------------------------

// //2. Check if the given variable is falsy and return "Invalid" if it is.

// let input = 0;
// console.log(input ? input : "Invalid");

// // --------------------------------------------------------------------------------------------

// //3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) {
//         continue
//     }
//     console.log(i)
// }

// // --------------------------------------------------------------------------------------------

// //4. Create an array of numbers and return only the even numbers using filter method.

// let arrNum = [1, 2, 3, 4, 5 , 6 ,7]
// console.log(arrNum.filter(num => num % 2 === 0))

// // --------------------------------------------------------------------------------------------

// // 5. Use the spread operator to merge two arrays, then return the merged array.

// let arr1=[1,2,3];
// let arr2=[4,5,6];
// let margedArr = [...arr1,...arr2]
// console.log(margedArr)

// // --------------------------------------------------------------------------------------------

// // 6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday).

// let input = 2;
// switch (input) {
//     case 1:
//         console.log('Sunday')
//         break;
//     case 2:
//         console.log('Monday')
//         break;
//     case 3:
//         console.log('Tuesday')
//         break;
//     case 4:
//         console.log('Wednesday')
//         break;
//     case 5:
//         console.log('Thursday')
//         break;
//     case 6:
//         console.log('Friday')
//         break;
//     case 7:
//         console.log('Saturday')
//         break;
//     default:
//         console.log('Not a day of the week')
//         break;
// }

// // --------------------------------------------------------------------------------------------

// //7. Create an array of strings and return their lengths using map method

// let arrStr = ["a", "ab", "abc" , "abcde"]
// console.log(arrStr.map(s => s.length))

// // --------------------------------------------------------------------------------------------

// //8. Write a function that checks if a number is divisible by 3 and 5.

// function divisible(num) {
//     if (num % 3 === 0 && num % 5 === 0) {
//         console.log('Divisible by both')
//     } else {
//         console.log('Not divisible by both 3 and 5')
//     }
// }
// divisible(30)

// // --------------------------------------------------------------------------------------------

// // 9. Write a function using arrow syntax to return the square of a number

// let squOfNum = num => num ** 2
// console.log(squOfNum(4))

// // --------------------------------------------------------------------------------------------

// // 10. Write a function that destructures an object to extract values and returns a formatted string

// function dest({ name, age }) {
//     return `${name} is ${age} years old`;
// }
// const person = { name: 'John', age: 25 }
// console.log(dest(person))

// // --------------------------------------------------------------------------------------------

// // 11. Write a function that accepts multiple parameters (two or more) and returns their sum.

// function sum(...val) {
//     return val.reduce((num1, num2) => num1 + num2)
// }
// console.log(sum(1,2,3,4))

// // --------------------------------------------------------------------------------------------

// // 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.

// function success() {
//     return new Promise((res) => {
//         setTimeout(() => { 
//             res("Success"); 
//         }, 3000);
//     });
// }

// success().then(msg => console.log(msg));

// // --------------------------------------------------------------------------------------------

// // 13. Write a function to find the largest number in an array.

// function largestNum(arr) {
//     return Math.max(...arr);
// }

// const arrNum = [1, 3, 7, 2, 4, 10, -1]
// console.log(largestNum(arrNum))

// // --------------------------------------------------------------------------------------------

// // 14. Write a function that takes an object and returns an array containing only its keys.

// function getKeys(obj) {
//     return Object.keys(obj);
// }

// const obj = { name: "John", age: 30 }
// console.log(getKeys(obj))

// // --------------------------------------------------------------------------------------------

// // 15. Write a function that splits a string into an array of words based on spaces.

// function splits(str) {
//     return str.split(' ')
// }

// console.log(splits("The quick brown fox"))