"use strict";
// In this program we are calculating the factorial of a non negative numbers using iterative loops
function factorial(num) {
    let fact = 1;
    if (num < 0) {
        throw new Error("The given number is negative, Plaease enter positive number");
    }
    for (let i = 1; i <= num; i++) {
        fact = fact * i;
    }
    console.log(`The factorial of given number ${num} is:`, fact);
}
factorial(6);
factorial(-5);
