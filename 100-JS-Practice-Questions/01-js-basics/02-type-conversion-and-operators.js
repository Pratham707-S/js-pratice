/*
=====================================================================
  SECTION 1: JAVASCRIPT BASICS — Type Conversion & Operators (Q8 to Q15)
=====================================================================
  Topics covered:
  - Explicit vs Implicit type conversion (coercion)
  - Arithmetic operators (+, -, *, /, %, **)
  - Comparison operators (== vs ===, != vs !==, <, >, <=, >=)
  - Logical operators (&&, ||, !)

  Run this file:
    node 100-JS-Practice-Questions/01-js-basics/02-type-conversion-and-operators.js
=====================================================================
*/

// ------------------------------------------------------------------
// Q8: Convert string prices "250" and "149.50" into numbers and find the total.
// ------------------------------------------------------------------
{
  const itemOne = "250";
  const itemTwo = "149.50";

  // If we did `itemOne + itemTwo`, JS would join them as "250149.50"!
  // Explicitly convert them using `Number(...)` first.
  const totalBill = Number(itemOne) + Number(itemTwo);

  console.log("Q8 (total bill):", totalBill);

  // TIP: `parseInt("250px")` grabs leading integers (250),
  // while `Number("250px")` returns NaN. Pick based on how strict you want to be.
}

// ------------------------------------------------------------------
// Q9: Predict and demonstrate implicit coercion with `+` vs `-`, `*`, `/`.
// ------------------------------------------------------------------
{
  // With `+`, if either side is a string, JS converts the other side to a string.
  const plusResult = "10" + 5; // "105"

  // With `-`, `*`, `/`, JS only knows math, so it tries converting strings to numbers.
  const minusResult = "10" - 5;  // 5
  const mulResult = "10" * "2";  // 20
  const boolMath = true + 1;     // 2 (true becomes 1, false becomes 0)

  console.log("Q9 (coercion):", { plusResult, minusResult, mulResult, boolMath });
}

// ------------------------------------------------------------------
// Q10: Convert minutes (e.g., 135 mins) into hours and remaining minutes.
// ------------------------------------------------------------------
{
  const totalMinutes = 135;

  // `Math.floor` drops the decimal part to give whole hours.
  // `%` (modulo / remainder) gives the leftover minutes.
  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  console.log(`Q10: ${totalMinutes} mins = ${hours} hr ${remainingMinutes} mins`);
}

// ------------------------------------------------------------------
// Q11: Calculate compound power & check last digit of a number.
// ------------------------------------------------------------------
{
  // NEW THING: `**` is the exponentiation (power) operator in modern JS.
  const twoPowerFive = 2 ** 5; // 32

  // Classic interview trick: `% 10` always extracts the last digit of a positive integer.
  const orderNumber = 4879;
  const lastDigit = orderNumber % 10; // 9

  console.log("Q11:", { twoPowerFive, lastDigit });
}

// ------------------------------------------------------------------
// Q12: Convert Celsius temperature to Fahrenheit (F = C * 9/5 + 32).
// ------------------------------------------------------------------
{
  const celsius = 37;
  const fahrenheit = (celsius * 9) / 5 + 32;

  // NEW THING: `.toFixed(1)` formats a number to 1 decimal place (returns a string).
  console.log(`Q12: ${celsius}°C = ${fahrenheit.toFixed(1)}°F`);
}

// ------------------------------------------------------------------
// Q13: Show why `===` (strict equality) is safer than `==` (loose equality).
// ------------------------------------------------------------------
{
  // `==` converts types behind your back, leading to surprising results:
  console.log("Q13 loose (==):", {
    "5 == '5'": 5 == "5",           // true
    "0 == false": 0 == false,       // true
    "'' == false": "" == false,     // true
    "null == undefined": null == undefined, // true
  });

  // `===` checks BOTH value AND data type — no hidden conversion.
  console.log("Q13 strict (===):", {
    "5 === '5'": 5 === "5",         // false
    "0 === false": 0 === false,     // false
    "null === undefined": null === undefined, // false
  });
}

// ------------------------------------------------------------------
// Q14: Check if a person can drive: age must be >= 18 AND hasLicense must be true.
// ------------------------------------------------------------------
{
  const age = 20;
  const hasLicense = true;
  const isDrunk = false;

  // `&&` requires EVERY condition to be true.
  // `!` flips a boolean (`!false` becomes `true`).
  const canDrive = age >= 18 && hasLicense && !isDrunk;

  console.log("Q14 (can drive?):", canDrive);
}

// ------------------------------------------------------------------
// Q15: Check if a shopper qualifies for free delivery:
//      cart total >= 500 OR user is a Prime member.
// ------------------------------------------------------------------
{
  const cartTotal = 320;
  const isPrimeMember = true;

  // `||` returns true if AT LEAST ONE condition is true.
  const getsFreeDelivery = cartTotal >= 500 || isPrimeMember;

  console.log("Q15 (free delivery?):", getsFreeDelivery);
}
